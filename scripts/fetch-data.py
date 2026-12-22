#!/usr/bin/env python3
"""統計ダッシュボード（総務省統計局）WebAPIから農業関連指標を追加取得し、
public/data/statistics*.json に未収録分だけを追記する。
利用条件: 公共データ利用規約（第1.0版）（PDL1.0）。出典表示のうえ利用。
系列コードは getIndicatorInfo 検索で実在を確認したもの（2026-12-21確認）。
値がない年・地域は掲載しない（0で埋めない）。2000年以降（年度表記は年度）を収録。
実行: python3 scripts/fetch-data.py
"""
import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

API = "https://dashboard.e-stat.go.jp/api/1.0/Json/getData"
BASE = Path(__file__).resolve().parent.parent / "public" / "data"
MIN_YEAR = 2000
RETRIEVED_AT = "2026-12-23"

# (系列コード, 指標名, cycle: 3=年/4=年度, regional ranks: 2=全国/3=都道府県)
WANTED = [
    ("0401010000000210010", "土地生産性（耕地面積1ヘクタール当たり）（年度）", "4", ["3", "2"]),
    ("0401020100000010040", "兼業農家数（販売農家）", "3", ["3", "2"]),
    ("0401020200000010010", "農家数（自給的農家）", "3", ["3", "2"]),
    ("0401030001000010010", "農業就業人口（販売農家）", "3", ["3", "2"]),
    ("0401030001010010010", "基幹的農業従事者数（販売農家）", "3", ["3", "2"]),
    ("0401040100000020000", "耕地面積比率（年度）", "4", ["3", "2"]),
    ("0401040100000110000", "耕地面積（農家1戸当たり）（年度）", "4", ["3", "2"]),
    ("0401100101000010010", "６次産業農業生産関連事業体数（農産加工）（年度）", "4", ["3", "2"]),
    ("0401100201000010030", "６次産業農業生産関連事業体年間販売金額（農産加工）（年度）", "4", ["3", "2"]),
    ("0701020301000110011", "従業者数（民営）（農業、林業）", "3", ["3", "2"]),
    ("0701050301000110011", "純付加価値額（民営）（農業、林業）", "3", ["3", "2"]),
    ("0401050001000010010", "作付面積（水稲）", "3", ["2"]),
    ("0401050002000010010", "作付面積（大豆）", "3", ["2"]),
    ("0401050003000010060", "作付面積（トマト）", "3", ["2"]),
    ("0401050003000010020", "作付面積（キャベツ）", "3", ["2"]),
    ("0401050003000010050", "作付面積（たまねぎ）", "3", ["2"]),
    ("0401060001000010010", "収穫量（水稲）", "3", ["2"]),
    ("0401060002000010010", "収穫量（大豆）", "3", ["2"]),
    ("0401060003000010060", "収穫量（トマト）", "3", ["2"]),
    ("0401060004000010010", "収穫量（みかん）", "3", ["2"]),
    ("0401060004000010020", "収穫量（りんご）", "3", ["2"]),
    ("0401060005000010010", "収穫量（茶）", "3", ["2"]),
    ("0401090100000020010", "食料自給率（米）（年度）", "4", ["2"]),
    ("0401090100000020050", "食料自給率（野菜）（年度）", "4", ["2"]),
    ("0401090100000020060", "食料自給率（果実）", "3", ["2"]),
    ("0401050003000010010", "作付面積（だいこん）", "3", ["2"]),
    ("0401050003000010030", "作付面積（レタス）", "3", ["2"]),
    ("0401050003000010040", "作付面積（ねぎ）", "3", ["2"]),
    ("0401050003000010070", "作付面積（メロン）", "3", ["2"]),
    ("0401060003000010010", "収穫量（だいこん）", "3", ["2"]),
    ("0401060003000010020", "収穫量（キャベツ）", "3", ["2"]),
    ("0401060003000010030", "収穫量（レタス）", "3", ["2"]),
    ("0401060003000010040", "収穫量（ねぎ）", "3", ["2"]),
    ("0401060003000010050", "収穫量（たまねぎ）", "3", ["2"]),
    ("0401060003000010070", "収穫量（メロン）", "3", ["2"]),
    ("0401090100000020020", "食料自給率（小麦）（年度）", "4", ["2"]),
    ("0401090100000020030", "食料自給率（魚介類）（年度）", "4", ["2"]),
    ("0401090100000020040", "食料自給率（肉類）（年度）", "4", ["2"]),
    ("0401030101000010010", "農業就業人口（男）（販売農家）", "3", ["3", "2"]),
    ("0401030201000010010", "農業就業人口（女）（販売農家）", "3", ["3", "2"]),
    ("0301100200010010010", "就業者数（農業）（国勢調査）", "3", ["3", "2"]),
    ("0301100201010010010", "就業者数（農業）（男）（国勢調査）", "3", ["3", "2"]),
    ("0301100202010010010", "就業者数（農業）（女）（国勢調査）", "3", ["3", "2"]),
    ("0701010201000110011", "事業所数（農業，林業）", "3", ["3", "2"]),
    ("0701020201000110011", "従業者数（農業，林業）", "3", ["3", "2"]),
    ("0705100300010110011", "県内総生産額（農業）（2011年基準）（年度）", "4", ["3", "2"]),
    ("0704200101000010020", "農家収入（可処分所得）", "3", ["3", "2"]),
    ("0704200201000010010", "農家支出（家計費）", "3", ["3", "2"]),
]


def get_json(params):
    url = API + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=90) as res:
        return json.load(res)


def as_list(v):
    if v is None:
        return []
    return v if isinstance(v, list) else [v]


def fetch(code, name, cycle, rank):
    data = get_json({
        "Lang": "JP", "IndicatorCode": code, "Cycle": cycle,
        "RegionalRank": rank, "IsSeasonalAdjustment": "1", "MetaGetFlg": "Y",
    })
    root = data["GET_STATS"]
    if str(root["RESULT"]["status"]) != "0":
        raise RuntimeError(f"{name} rank{rank}: API status {root['RESULT']['status']}")
    sd = root["STATISTICAL_DATA"]
    unit = ""
    regions = {}
    for obj in as_list(sd["CLASS_INF"]["CLASS_OBJ"]):
        if obj.get("@id") == "unit":
            cls = as_list(obj.get("CLASS"))
            if cls:
                unit = cls[0].get("$", "")
        if obj.get("@id") == "regionCode":
            for c in as_list(obj.get("CLASS")):
                regions[c["@code"]] = c["@name"]
    rows = []
    for row in as_list(sd["DATA_INF"]["DATA_OBJ"]):
        v = row["VALUE"]
        if v.get("@indicator") != code:
            continue
        m = re.match(r"^(\d{4})(?:CY|FY)00$", str(v.get("@time", "")))
        if not m:
            continue
        year = int(m.group(1))
        if year < MIN_YEAR or year > 2026:
            continue
        region = regions.get(v.get("@regionCode"))
        if not region:
            continue
        text = str(v.get("$", "")).replace(",", "").strip()
        if text in ("", "-", "…", "x"):
            continue
        try:
            value = float(text)
        except ValueError:
            continue
        if value == int(value):
            value = int(value)
        rows.append([region, name, year, value, unit])
    return unit, rows


def main():
    meta = json.loads((BASE / "statistics.json").read_text(encoding="utf-8"))
    existing = {i["code"] for i in meta["indicators"]}
    all_rows = []
    for part in meta["parts"]:
        all_rows += json.loads((BASE / part).read_text(encoding="utf-8"))["rows"]
    added = 0
    for code, name, cycle, ranks in WANTED:
        if code in existing:
            print("skip existing", code, name)
            continue
        rows = []
        unit = ""
        for rank in ranks:
            unit, fetched = fetch(code, name, cycle, rank)
            rows += fetched
            time.sleep(0.4)
        # 重複除去（同一地域・年は先勝ち）
        seen = set()
        uniq = []
        for r in rows:
            key = (r[0], r[2])
            if key in seen:
                continue
            seen.add(key)
            uniq.append(r)
        if not uniq:
            raise RuntimeError(f"{name}: データ0件")
        uniq.sort(key=lambda r: (r[0], r[2]))
        years = [min(r[2] for r in uniq), max(r[2] for r in uniq)]
        meta["indicators"].append({"indicator": name, "code": code, "unit": unit, "years": years})
        all_rows += uniq
        added += len(uniq)
        print("added", code, name, unit, years, len(uniq), "件")
    # 1500件ごとに分割して書き戻す
    parts = []
    for i in range(0, len(all_rows), 1500):
        part = f"statistics-{len(parts) + 1}.json"
        (BASE / part).write_text(
            json.dumps({"rows": all_rows[i:i + 1500]}, ensure_ascii=False, separators=(",", ":")),
            encoding="utf-8")
        parts.append(part)
    meta["parts"] = parts
    meta["total"] = len(all_rows)
    meta["retrievedAt"] = RETRIEVED_AT
    if "2026-12-23" not in meta["note"]:
        meta["note"] += "2026-12-23に追加指標（就業者数（農業）男女別、事業所数・従業者数（農業，林業）、県内総生産額（農業）、農家収入・農家支出、2000年以降）を取得しました。公表地域・公表年は指標により異なります。"
    (BASE / "statistics.json").write_text(
        json.dumps(meta, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"追加 {added}件 / 合計 {len(meta['indicators'])}指標・{len(all_rows)}件 / parts {len(parts)}")


if __name__ == "__main__":
    main()
