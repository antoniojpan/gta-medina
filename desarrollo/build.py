from pathlib import Path
import subprocess
subprocess.run(['node_modules/.bin/esbuild','main.js','--bundle','--minify','--outfile=game.js'],check=True)
out=Path('page.html').read_text().replace('LICENSE_TEXT',Path('node_modules/three/LICENSE').read_text()).replace('GAME_SCRIPT',Path('game.js').read_text().replace('</script','<\\/script'))
assert out.count('</script>')==2
Path('../Medina.html').write_text(out)
Path('../index.html').write_text(out)
