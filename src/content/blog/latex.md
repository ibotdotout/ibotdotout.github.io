---
title: All about Latex
tags: latex
date: 2015-02-07
---

### Install Latex OSX (mactex)

```sh
$ brew cask install mactex
```

### Figures
- [How to avoid showing the filename when using graphicx?](http://tex.stackexchange.com/questions/4129/how-to-avoid-showing-the-filename-when-using-graphicx) - Ans: avoid filename with space
- [figure span to one column on double column page](http://tex.stackexchange.com/questions/34063/figure-span-to-one-column-on-double-column-page)

  ```tex
  % In twocolumn mode, the figure* environment stretches over the entire page width
  \begin{figure*}
    \centering \includegraphics{figure}
    \caption{This is a figure caption}
  \end{figure*}
  ```

### Label
- [LaTeX/Labels and Cross-referencing](http://en.wikibooks.org/wiki/LaTeX/Labels_and_Cross-referencing)

```tex
\caption{Close-up of a gull\label{fig:gull}}
```

### [Landscape](http://tex.stackexchange.com/questions/168309/landscape-figure-on-different-page-to-heading)

```tex
\usepackage{pdflscape}

\begin{document}
\begin{landscape}
.
.
.
\end{landscape}
\end{document}
```


### Math Equation

```tex
# inline equation
$ a + b $ #equation
$$ a + b $$ #equation in new line

# equation
\begin{eqaution}
\end{eqaution}

# equation array
\begin{eqnarray}
\end{eqnarray}
```

- [Import equations into Keynote](http://www.clas.kitasato-u.ac.jp/~fujiwara/keyNote/equationToKeynote.html)
- [Keynote - How to Math on slide (Video)](https://www.youtube.com/watch?v=dgVrj62AiAU)
- [Mathematical expressions](https://www.sharelatex.com/learn/Mathematical_expressions)
- [LaTeX/Mathematics](http://en.wikibooks.org/wiki/LaTeX/Mathematics)
- [math symbols and equations](https://kogler.wordpress.com/2008/03/21/latex-use-of-math-symbols-formulas-and-equations/)
- [The Great, Big List of LATEX Symbols](http://www.rpi.edu/dept/arc/training/latex/LaTeX_symbols.pdf)
- [LaTeX – Multiline equations, systems and matrices](https://kogler.wordpress.com/2008/03/21/latex-multiline-equations-systems-and-matrices/)
- [How do I left-align entries in a matrix with \begin{matrix}?](http://tex.stackexchange.com/questions/45001/how-do-i-left-align-entries-in-a-matrix-with-beginmatrix)


### [Table](https://www.sharelatex.com/learn/Tables)
* [LaTeX Table Generator](http://www.tablesgenerator.com)
* [Positioning images and tables](https://www.sharelatex.com/learn/Positioning_images_and_tables)
* [LaTeX table fixed width](http://www.sascha-frank.com/Faq/tables_six.html)
* [Multi-column and multi-row cells in LaTeX tables](http://texblog.org/2012/12/21/multi-column-and-multi-row-cells-in-latex-tables/)
* [LaTeX/Tables](http://en.wikibooks.org/wiki/LaTeX/Tables)
* [Improve your tables with booktabs](http://www.howtotex.com/packages/improve-your-tables-with-booktabs/)


### Spreadtab - Calculatable Table latex
* [How can I sum two values and store the result in other variable?](http://tex.stackexchange.com/questions/30081/how-can-i-sum-two-values-and-store-the-result-in-other-variable)
* [Calculations in Table using spreadtab](http://tex.stackexchange.com/questions/130942/calculations-in-table-using-spreadtab)
* [Spreadtab User’s manual](http://ctan.megagod.net/tex-archive/macros/latex/contrib/spreadtab/spreadtab_doc_en.pdf)

  ```tex
  # read more in document
  # 2.5 Copy a formula

  \STcopy{>x,vy}{formula}

  # 3.2 Number formatting and the fp package

  # foating point numbers are rounded to 2 digits
  \STautoround{2}
  ```

### Separate compilation of child documents
* [Subfiles](https://en.wikibooks.org/wiki/LaTeX/Modular_Documents#Subfiles)

    > use setting from master latex

* [Standalone](https://en.wikibooks.org/wiki/LaTeX/Modular_Documents#Standalone)

    > have own setting not using from master latex

### Tips

* [Insert Pdf Page](http://tex.stackexchange.com/questions/124621/can-i-include-the-page-number-when-using-includepdf)
* [Not abbreviate the author name](http://tex.stackexchange.com/questions/185155/is-is-possible-to-not-abbreviate-the-author-name-of-only-one-reference-in-my-bib)

  ```tex
    author = \{\{\relax World Health Organization\} and others\}
  ```

* [citation treated like one word?](http://ubuntuforums.org/showthread.php?t=1275429)

  ```tex
    Jim\-inez Mart\-inez, Val\-dez Diaz
    # or using \hyphenation to cut all the documents
    \hyphenation{Jim-inez Mart-inez, Val-dez Diaz}
  ```

* Word Cut

  ```tex
    using \- or < space >
  ```

* [A bash script to clean latex temp files](https://gist.github.com/dougalsutherland/266983/9c88f1ca1cf1420af03166dcfccb9cb10a21c110)
* [save table on a separate file]( http://tex.stackexchange.com/questions/150829/save-table-on-a-separate-file)

  ```tex
  \input{table.tex}
  ```

* Defining your own commands - [Commands](https://www.sharelatex.com/learn/Defining_your_own_commands), [Environments](https://www.sharelatex.com/learn/Environments)
* [Text Style](https://www.sharelatex.com/learn/Bold,_italics_and_underlining)
* hidden character

  ```tex
  \phantom{-} %hidden character
  ```

* [Custom alignment of text in itemized environment](http://tex.stackexchange.com/questions/147679/custom-alignment-of-text-in-itemized-environment)

### IEEE Paper

1. [How to add the IEEE copyright and publication id on a IEEETran conference .tex file](https://softhandover.wordpress.com/2014/01/08/how-to-add-the-ieee-copyright-and-publication-id-on-a-ieeetran-conference-tex-file/)
1. [How to write a conference paper (IEEE, ACM) using Latex](https://www.youtube.com/watch?v=y0VrXGd_xRc)
2. [LaTeX tutorial: How to cite references/paper/articles in Latex](https://www.youtube.com/watch?v=5ifh3NF-k-k)

   ```tex
   # cite to bibtex references
   \usepackage{cite}
   \cite{sample1234}
   
   # referecnes from bibtex
   \bibliographystyle{IEEEtran}
   \bibliography{file_of_bibex}
   ```

### BibTex
- [How to use BibTeX](http://www.bibtex.org/Using/)
- [Bibtex, Latex compiling](http://tex.stackexchange.com/questions/204291/bibtex-latex-compiling)

  ```sh
  # build latex + bibtex
  $ pdflatex paper.tex
  $ bibtex paper # without extension
  $ pdflatex paper.tex
  $ pdflatex paper.tex
  ```

### Latex Slide (Beamer)
* [Presentations with Beamer pt 1 - Getting Started](https://www.sharelatex.com/blog/2013/08/13/beamer-series-pt1.html)
* [Beamer - ShareLatex](https://www.sharelatex.com/learn/Beamer)
* [How to make a presentation with Latex - Introduction to Beamer](http://www.math-linux.com/latex-26/article/how-to-make-a-presentation-with-latex-introduction-to-beamer)
* [Beamer by Example](http://tug.org/pracjourn/2005-4/mertz/mertz.pdf)
* [Norm Matloff's Quick Tutorial on the Beamer Package for Slide Making
in LaTeX](http://heather.cs.ucdavis.edu/~matloff/beamer.html)
* [Presentations - Latex Templates](http://www.latextemplates.com/cat/presentations)

#### Beamer Theme
* [Beamer theme gallery](http://deic.uab.es/~iblanes/beamer_gallery/index_by_theme.html)
* [Beamer theme gallery: Copenhagen default default](http://deic.uab.es/~iblanes/beamer_gallery/individual/Copenhagen-default-default.html)

### Resouces
1. [Thai Latex User Group](http://thaitug.daytag.org/)
2. [Thai LaTeX and MATLAB](https://thailatex.wordpress.com)
3. [ShareLaTeX Blog](https://www.sharelatex.com/blog/latex-guides/beginners-tutorial.html)
4. Latex Online Editor - [Overleaf](https://www.overleaf.com) , [ShareLatex](https://www.sharelatex.com)

#### Video
3. [Techpush LaTex Beginner Tutorial Guide](https://www.youtube.com/playlist?list=PL8D253694FEBEEB72)
4. [Video Tutorials - Overleaf](https://www.overleaf.com/help/category/video_tutorials)

#### Book
1. [The Not So Short Introduction to LATEX2ε](https://tobi.oetiker.ch/lshort/lshort.pdf)
2. [LATEX2ε Cheat Sheet](http://www.stdout.org/~winston/latex/latexsheet-a4.pdf)

#### Example
1. [IEEE Example Conf/Journal](http://carmaux.cs.gsu.edu/~mweeks/latex/)

### Latex Docker
* [How to install LaTex on Ubuntu or Debian](http://xmodulo.com/how-to-install-latex-on-ubuntu-or-debian.html)
* [Docker tooling - Latex](https://www.blang.io/posts/2015-04_docker-tooling-latex/)
* [Latex docker container](https://github.com/blang/latex-docker)

### ETC.
* [ThaiLaTeX Now Supports UTF-8](http://thep.blogspot.com/2009/07/thailatex-now-supports-utf-8.html)
* [swath](http://thep.blogspot.com/2014/09/swath-053.html)
* [What is the difference between \let and \def?](http://tex.stackexchange.com/questions/258/what-is-the-difference-between-let-and-def)
* [What is the difference between \def and \newcommand?](http://tex.stackexchange.com/questions/655/what-is-the-difference-between-def-and-newcommand)
