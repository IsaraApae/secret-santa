# Fonts

Trimmed from the files Google Fonts serves, so pages load less. `src/app/layout.tsx` uses them.

- `fraunces-*.woff2`: Fraunces with softness fixed at 100 and weights 400 to 700, in Google's Latin, extended Latin and Vietnamese parts.
  Copyright 2020 The Fraunces Project Authors (github.com/undercasetype/Fraunces)
- `baht.woff2`: only ฿, from Noto Serif Thai.
  Copyright 2022 The Noto Project Authors (https://github.com/notofonts/thai)

A weight outside 400 to 700, or another softness, needs new files (fontTools: `instancer`, then `subset` for ฿).

Both are under the SIL Open Font License, Version 1.1: see [OFL.txt](OFL.txt).
