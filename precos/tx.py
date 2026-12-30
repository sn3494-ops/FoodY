import re,html,sys
def tx(s):
    s=re.sub(r'<(script|style|svg|template).*?</\1>',' ',s,flags=re.S);return re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>','|',s))).replace('| |','|')
