# 판단기틀.css / 판단기틀.js 를 각 도구에 다시 넣는다. 틀을 고친 뒤 실행: python 적용.py
# 각 도구의 <style id="sh-css">, <script id="sh-js"> 안쪽만 바꾼다. 신고서 작성기 두 개는 작성기틀.css 를 <style id="sh-big"> 에 넣는다.
import re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
FILES = [
    '주말수업/net급여 계산기/index.html',
    '주말수업/종합소득세 과세표준 산출세액 계산기/index.html',
    '주말수업/장부 의무 구분/index.html',
    '주말수업/일용직/index.html',
    '주말수업/연말정산 모의계산기/index.html',
    '주말수업/연말정산 도우미/web/index.html',   # 바꾼 뒤 build_web.py 실행
    '주말수업/연말정산 클로드 에이전트/scripts/webapp/index.html',
    '주말수업/연말정산 클로드 에이전트/scripts/make_dashboard.py',   # 바꾼 뒤 python scripts/make_dashboard.py --all --replace
    '주말수업/연말정산 클로드 에이전트/index.html',
    '주말수업/급여대장/index.html',
    '홈페이지/index.html',
    '주말수업/종합소득세 신고서 작성기/종합소득세_신고서_작성기.html',   # 바꾼 뒤 tools/단계사본만들기.ps1
    '법인세 작업물/법인세 과세표준 및 세액신고서 작성기/법인세_신고서_작성기.html',
]

def apply(t):
    css = (HERE / '판단기틀.css').read_text(encoding='utf-8')
    js = (HERE / '판단기틀.js').read_text(encoding='utf-8')
    big = (HERE / '작성기틀.css').read_text(encoding='utf-8')
    t = re.sub(r'(<style id="sh-big">).*?(</style>)', lambda m: m[1] + '\n' + big + m[2], t, flags=re.S)
    t = re.sub(r'(<style id="sh-css">).*?(</style>)', lambda m: m[1] + '\n' + css + m[2], t, flags=re.S)
    return re.sub(r'(<script id="sh-js">).*?(</script>)', lambda m: m[1] + '\n' + js + m[2], t, flags=re.S)

if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    for f in FILES:
        p = ROOT / f
        if not p.exists():
            print('없음', f); continue
        a = p.read_bytes().decode('utf-8'); b = apply(a)
        if a != b: p.write_bytes(b.encode('utf-8'))
        print('바꿈' if a != b else '그대로', f)
