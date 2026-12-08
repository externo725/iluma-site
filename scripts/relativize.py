"""Derleme sonrası tüm site içi bağlantıları göreli yapar.
Böylece site hem alan adında (/) hem de kullanici.github.io/depo-adi/ altında çalışır.
Kullanım: python3 scripts/relativize.py dist [--html]   (--html: bağlantılara .html ekler)"""
import os, re, sys

root = sys.argv[1]
with_html = '--html' in sys.argv
pages = set()
for d, _, fs in os.walk(root):
    for f in fs:
        if f.endswith('.html'):
            pages.add(os.path.relpath(os.path.join(d, f), root).replace(os.sep, '/'))

def target(url, pre):
    path, _, frag = url.partition('#')
    path = path.lstrip('/')
    frag = '#' + frag if frag else ''
    if path == '':
        t = (pre + 'index.html') if with_html else (pre or './')
    elif path + '.html' in pages:
        t = pre + (path + '.html' if with_html else path)
    elif os.path.exists(os.path.join(root, path)):
        t = pre + path
    else:
        return None
    return t + frag

for rel in pages:
    fp = os.path.join(root, rel)
    pre = '../' * rel.count('/')
    s = open(fp, encoding='utf-8').read()

    def attr(m):
        t = target(m.group(3), pre)
        return m.group(0) if t is None else f'{m.group(1)}={m.group(2)}{t}{m.group(2)}'
    s = re.sub(r'(href|src|data-img)=(["\'])(/(?!/)[^"\']*)\2', attr, s)

    def srcset(m):  # srcset="/a.webp 420w, /b.webp 640w"
        parts = []
        for item in m.group(2).split(','):
            bits = item.strip().split(None, 1)
            if bits and bits[0].startswith('/') and not bits[0].startswith('//'):
                t = target(bits[0], pre)
                if t is not None:
                    bits[0] = t
            parts.append(' '.join(bits))
        return f'{m.group(1)}="{", ".join(parts)}"'
    s = re.sub(r'(srcset|imagesrcset)="([^"]*)"', srcset, s)

    def jsonpath(m):  # yollar data-* içindeki JSON'da (&quot;/img/..&quot;)
        t = target(m.group(1), pre)
        return m.group(0) if t is None else f'&quot;{t}&quot;'
    s = re.sub(r'&quot;(/(?!/)[^&]*)&quot;', jsonpath, s)
    open(fp, 'w', encoding='utf-8').write(s)

for d, _, fs in os.walk(root):
    for f in fs:
        if f.endswith('.css'):
            fp = os.path.join(d, f)
            depth = os.path.relpath(fp, root).count(os.sep)
            s = open(fp, encoding='utf-8').read()
            s = re.sub(r'url\(/(?!/)', 'url(' + '../' * depth, s)
            open(fp, 'w', encoding='utf-8').write(s)
print(f'{len(pages)} sayfa göreli bağlantıya çevrildi')
