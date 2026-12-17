# Resume

`Mihir_Sahu.tex` is the source for the resume that the site serves at
`/Mihir_Sahu.pdf` (`public/Mihir_Sahu.pdf`). This folder sits outside `public/`, so the
LaTeX source is version-controlled but the site doesn't serve it.

## Updating the resume

1. Edit `Mihir_Sahu.tex`.
2. Compile it with **pdfLaTeX**. You can use Overleaf, or run `pdflatex Mihir_Sahu.tex`
   locally. The template uses pdfTeX-only commands (`\input{glyphtounicode}` and
   `\pdfgentounicode=1`), so XeLaTeX and Tectonic won't compile it unchanged.
3. Replace `public/Mihir_Sahu.pdf` with the new PDF.
4. Commit the `.tex` and the PDF together, so each PDF version matches its source.
