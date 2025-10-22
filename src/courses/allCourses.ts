import { CourseData, bioinformaticsCourse } from './bioinformatics';

// Master Bash for Bioinformatics Course
export const bashCourse: CourseData = {
  id: "master-bash-bioinformatics",
  title: "Master Bash for Bioinformatics",
  instructor: "Bioinformatics Expert",
  rating: "4.9",
  studentsCount: "8.5k",
  level: "Beginner to Intermediate",
  duration: "~8 lectures",
  language: "English",
  whatYouWillLearn: [
    "Master Linux command-line fundamentals for bioinformatics",
    "Learn file system navigation and text processing",
    "Understand pipelines and automation for large datasets",
    "Practice with real bioinformatics data analysis workflows",
    "Build reproducible analysis scripts",
    "Work with HPC and cloud environments"
  ],
  sections: [
    {
      id: 1,
      title: "Lecture 1: Introduction to Linux for Bioinformatics | Bioinformatics Data Analysis Ep. 1",
      videoId: "V1WI2B_EUPE",
      duration: "45m",
      subsections: [
        {
          heading: "What is Linux and why it matters for bioinformatics",
          content: "Linux is an open-source, UNIX-like operating system widely used in research and production because of its robustness, scriptability, and ecosystem of tools suited to high-throughput data. Most bioinformatics software is developed and tested on Linux; command-line usage enables automation, reproducibility, and integration with cluster/HPC and cloud systems. Linux distributions commonly used: Ubuntu/Debian (user-friendly), CentOS/RHEL (enterprise/HPC), and lightweight distributions for containers."
        },
        {
          heading: "Core concepts you must understand",
          content: "File system layout: /home for users, /etc for configuration, /usr for installed programs, /var for variable data — knowing where files live prevents confusion when installing or locating outputs. Text streams and pipelines: understanding stdin, stdout, stderr and how to pipe commands with | is essential for chaining tools without writing intermediate files. Permissions and users: read/write/execute bits, chown/chmod, sudo usage — crucial when installing software or running tools on shared systems. Processes and job control: backgrounding (&), foregrounding, nohup, screen and tmux for long-running analyses on remote servers."
        },
        {
          heading: "Terminal basics for bioinformaticians",
          content: "Navigating directories: pwd, cd, ls with flags (ls -lh, ls -la) — practice to quickly inspect directories holding large datasets. Working with files: cat, less, head, tail, split, wc — used to inspect fastq/fasta headers, glimpse large files and count records. Editing: nano, vi/vim — learn minimal editing operations to fix configuration files or change script parameters on remote nodes."
        },
        {
          heading: "Why command-line and scripting beats GUIs for large datasets",
          content: "Automation: scripts let you run identical operations on hundreds of samples; manual GUIs are error-prone and slow. Reproducibility: scripts can be version-controlled and re-run with the same parameters; this is crucial for publications and audits. Performance: command-line tools are typically lighter and can be parallelized more easily in HPC or cloud environments."
        },
        {
          heading: "Basic exercises to build confidence",
          content: "List all files larger than 1GB in a directory and sort by size (use find, -size, and sort). Count sequence records in a FASTA/FASTQ without decompressing large gz files using zcat and grep/wc. Write a one-line pipeline to extract sequence IDs from a FASTQ and produce a unique list."
        },
        {
          heading: "File formats and quick inspection tips",
          content: "FASTQ: four-line per read format. Validate with fastqc but quick checks via head -n 8 and grep '^@' are useful. FASTA: header lines start with '>' and sequences follow; use grep -n '^>' to count records. SAM/BAM: human-readable SAM for debugging; BAM is compressed binary — use samtools view and samtools flagstat for quick stats."
        },
        {
          heading: "Environment & package management",
          content: "Use conda (Miniconda/Anaconda) to manage bioinformatics packages and avoid conflicts; create environments per project. Understand PATH ordering and how sourcing environment activation scripts affects which tool is used."
        },
        {
          heading: "Best practices",
          content: "Keep raw data immutable: copy raw reads into a project directory and never overwrite originals — use checksums (md5sum) to verify integrity. Use clear, consistent naming conventions for sample files and directories to simplify batching and parsing by scripts. Log commands (script headers, date, git commit hash) so analyses are traceable."
        },
        {
          heading: "Common pitfalls and troubleshooting",
          content: "Permissions errors when moving files to shared filesystems — learn to inspect and change ownership properly instead of using root indiscriminately. Disk space — check df -h and du -sh; large FASTQ and intermediate files often fill /tmp or home directories unexpectedly. Memory and CPU understanding — know when a tool is CPU-bound vs memory-bound to request appropriate resources on HPC."
        },
        {
          heading: "Next steps & resources",
          content: "Practice: set up a small dataset and run through QC, read counting and simple alignment exercises. Recommended reading: simple Linux CLI tutorials, Bioinformatics-specific shell scripting guides, and conda documentation. Community: join forums (Biostars, SeqAnswers), GitHub repos of popular tools, and mailing lists for updated best practices."
        }
      ]
    },
    {
      id: 2,
      title: "Lecture 2: Advanced Bash Commands for Bioinformatics",
      videoId: "QBdZ-KvCwQ0",
      duration: "50m",
      subsections: [
        {
          heading: "Advanced file operations",
          content: "Learn advanced file manipulation techniques for bioinformatics data processing."
        }
      ]
    },
    {
      id: 3,
      title: "Lecture 3: Text Processing and Data Manipulation",
      videoId: "jX5zS3uvlkQ",
      duration: "55m",
      subsections: [
        {
          heading: "Text processing tools",
          content: "Master grep, awk, sed, and other text processing tools for biological data analysis."
        }
      ]
    },
    {
      id: 4,
      title: "Lecture 4: Pipeline Development and Automation",
      videoId: "mcQiUCW9AU8",
      duration: "60m",
      subsections: [
        {
          heading: "Building bioinformatics pipelines",
          content: "Learn to create robust, reproducible analysis pipelines using bash scripting."
        }
      ]
    },
    {
      id: 5,
      title: "Lecture 5: Working with Large Datasets",
      videoId: "TZFoY5V7_nI",
      duration: "45m",
      subsections: [
        {
          heading: "Efficient data handling",
          content: "Techniques for working with large genomic datasets efficiently."
        }
      ]
    },
    {
      id: 6,
      title: "Lecture 6: HPC and Cloud Computing",
      videoId: "IfNPaJ19fpo",
      duration: "50m",
      subsections: [
        {
          heading: "High-performance computing",
          content: "Learn to work with HPC systems and cloud computing platforms for bioinformatics."
        }
      ]
    },
    {
      id: 7,
      title: "Lecture 7: Quality Control and Validation",
      videoId: "nGgVPqArG8c",
      duration: "45m",
      subsections: [
        {
          heading: "Data quality assessment",
          content: "Implement quality control measures for bioinformatics data analysis."
        }
      ]
    },
    {
      id: 8,
      title: "Lecture 8: Best Practices and Troubleshooting",
      videoId: "4Y8EaIF-XLs",
      duration: "40m",
      subsections: [
        {
          heading: "Production workflows",
          content: "Best practices for production bioinformatics workflows and common troubleshooting techniques."
        }
      ]
    }
  ]
};

// Master Biopython for Bioinformatics Course
export const biopythonCourse: CourseData = {
  id: "master-biopython-bioinformatics",
  title: "Master Biopython for Bioinformatics",
  instructor: "Python Bioinformatics Expert",
  rating: "4.8",
  studentsCount: "12.3k",
  level: "Intermediate",
  duration: "~9 lectures",
  language: "English",
  whatYouWillLearn: [
    "Master Biopython library for biological data analysis",
    "Work with sequence data in various formats",
    "Perform BLAST searches and parse results",
    "Access online biological databases programmatically",
    "Build automated bioinformatics pipelines",
    "Integrate with other Python scientific libraries"
  ],
  sections: [
    {
      id: 1,
      title: "Lecture 1: Biopython Introduction | Bioinformatics with Python | Ep. 1",
      videoId: "-dxKqcK6RuU",
      duration: "50m",
      subsections: [
        {
          heading: "What is Biopython?",
          content: "Biopython is an open-source collection of Python tools for computational biology and bioinformatics. It provides ready-made functionality for sequence handling, file format parsing, accessing online resources, running common analyses and manipulating biological data structures. It is designed to make common bioinformatics tasks simple and scriptable, enabling reproducible workflows and rapid prototyping of analyses. Key advantages: active community, many contributed modules, integration with Python ecosystem (NumPy, pandas, matplotlib), and ease of learning for those familiar with Python."
        },
        {
          heading: "Core modules and objects",
          content: "Seq and MutableSeq: represent sequences and provide utility methods (complement, reverse_complement, transcribe, translate). SeqRecord: combines sequence + metadata (id, name, description, annotations, letter_annotations) — useful when handling multiple sequences with labels. Bio.SeqIO: unified input/output for common formats (FASTA, FASTQ, GenBank, etc.) — allows reading/writing sequences as Python iterators. Bio.AlignIO: handling alignments in formats such as CLUSTAL, Stockholm, and handling multiple sequence alignment objects."
        },
        {
          heading: "Common workflows enabled by Biopython",
          content: "Parsing and converting between sequence file formats quickly (FASTA ⇄ GenBank ⇄ FASTQ), enabling downstream tools to receive the correct input. Programmatic access to BLAST and other command-line tools; parsing BLAST XML/Tabular results for downstream filtering. Fetching sequences and metadata from online resources (NCBI Entrez) for bulk retrieval and automated database building."
        },
        {
          heading: "Practical examples to internalize concepts",
          content: "Read a FASTA file and compute GC content per sequence using SeqIO; write a CSV summary with sequence id, length, and GC%. Translate a set of CDS nucleotide sequences into protein sequences and detect premature stop codons or frame shifts via translation tables. Fetch gene records from NCBI using Entrez.esearch and Entrez.efetch to assemble a local FASTA of orthologs for phylogenetic analysis."
        },
        {
          heading: "Best practices when coding with Biopython",
          content: "Work with iterators (for record in SeqIO.parse(...)) to handle large files without loading everything into memory. Attach meaningful metadata to SeqRecord.annotations and SeqRecord.letter_annotations so downstream steps can consume it. Combine Biopython with pandas for tabular summaries and NumPy for numeric operations to take advantage of both ecosystems."
        },
        {
          heading: "Common pitfalls and troubleshooting",
          content: "Beware of inconsistent FASTA headers — use canonical parsing to extract IDs and store the rest as description or annotations. Translation issues: ensure sequences are in-frame and free of ambiguous characters; handle non-standard nucleotides gracefully. Network fetching: respect NCBI rate limits (add email, use api_key if available) and implement retry/backoff for robustness."
        },
        {
          heading: "Exercises",
          content: "Write a script that reads a multi-FASTA, calculates sequence length and GC-content, and writes results as CSV. Use SeqIO to convert a GenBank file into separate FASTA files for each CDS, translating and saving proteins."
        }
      ]
    },
    {
      id: 2,
      title: "Lecture 2: Top Python Libraries for Bioinformatics Data Analysis | Bioinformatics Ep. 2",
      videoId: "OkErkmSfBEs",
      duration: "55m",
      subsections: [
        {
          heading: "Python ecosystem for bioinformatics — an overview",
          content: "Biopython: sequence/structure I/O and basic analysis (covered in Lecture 1). pandas: powerful tabular data manipulation and IO — ideal for sample sheets, variant annotation tables, and summary statistics. NumPy & SciPy: numerical computing for algorithmic needs (matrix operations, linear algebra, statistics). matplotlib & seaborn: plotting libraries for publication-ready figures and exploratory data analysis. scikit-learn: classical machine-learning algorithms (classification, clustering, dimensionality reduction) applied to omics-level features."
        },
        {
          heading: "Specialized libraries for genomics and sequencing",
          content: "pysam: Python bindings for samtools — read/write/query BAM/SAM/CRAM files efficiently. pyVCF / cyvcf2: parsing VCFs for variant-centric analyses; cyvcf2 provides speed for large VCFs. pybedtools: wrapper around BEDTools for interval operations in Python, enabling intersections, merges, and region manipulations. scikit-bio: sequence and phylogenetics utilities; helpful for distance calculations and population analyses."
        },
        {
          heading: "Structural biology and proteomics",
          content: "Bio.PDB (in Biopython): parse and manipulate PDB files for structural analysis, coordinate extraction and secondary structure parsing. mdtraj/MDAnalysis: analyze molecular dynamics trajectories for detailed protein motion studies."
        },
        {
          heading: "Data science tooling and reproducibility",
          content: "jupyter / jupyterlab: interactive notebooks for exploratory analyses, tutorials and reproducible workflows. snakemake / Nextflow (Python-friendly pipelines): orchestrate reproducible pipelines that integrate Python scripts and external tools. conda and pipenv: environment management to ensure dependencies are reproducible across machines."
        },
        {
          heading: "How to choose libraries",
          content: "Prefer well-maintained, widely used libraries with active communities and good documentation. Use lightweight bindings (cyvcf2, pysam) when performance matters on large biological files. Combine libraries: e.g., parse BAM with pysam, extract features to pandas DataFrame and then run scikit-learn models."
        },
        {
          heading: "Practical exercises",
          content: "Load a VCF with cyvcf2, compute allele frequency per variant, and summarize results in pandas (histogram, top variants by AF). Use pybedtools to find overlaps between peaks (BED) and gene annotations (GTF/GFF) and output a CSV count table per gene."
        }
      ]
    },
    {
      id: 3,
      title: "Lecture 3: Bioinformatics File Formats Explained | FASTA, FASTQ, GFF, VCF & More | Ep. 3",
      videoId: "YtDF2VYkysI",
      duration: "45m",
      subsections: [
        {
          heading: "BED",
          content: "Simple interval format (0-based start, 1-based end) used for lightweight region operations. Widely used with BEDTools for intersections and set operations."
        },
        {
          heading: "SAM/BAM/CRAM",
          content: "SAM: text alignment format; BAM: compressed binary equivalent; CRAM: more space-efficient compressed format. Use pysam for Python access."
        },
        {
          heading: "Exercises",
          content: "Parse a mixed folder of FASTA/FASTQ/GFF files, detect formats programmatically using Biopython and custom heuristics, and produce a summary report listing record counts and basic statistics."
        }
      ]
    },
    {
      id: 4,
      title: "Lecture 4: Setup Coding Environment for Biopython | Install Python, VS Code & Jupyter | Ep. 4",
      videoId: "eVBU_rfMGmI",
      duration: "45m",
      subsections: [
        {
          heading: "Testing and linting",
          content: "Add basic tests for utility functions using pytest; use flake8 or pylint to keep code consistent and readable."
        },
        {
          heading: "Continuous integration",
          content: "For larger projects, use CI (GitHub Actions, GitLab CI) to run tests and validate that packages install in a clean environment."
        },
        {
          heading: "Exercises",
          content: "Set up the conda environment, launch JupyterLab, and run a notebook that loads Biopython and plots base composition of an example FASTA."
        }
      ]
    },
    {
      id: 5,
      title: "Lecture 5: Sequence Analysis with Biopython | DNA, RNA & Protein | Bioinformatics Ep. 5",
      videoId: "R1jL5ntUvZo",
      duration: "50m",
      subsections: [
        {
          heading: "Pattern matching and motif searches",
          content: "Search sequences using Python regex or Seq methods; use Biopython's motif module or integrate with MEME outputs for advanced motif discovery."
        },
        {
          heading: "Quality handling for reads",
          content: "Parse FASTQ with SeqIO, access letter_annotations['phred_quality'] to filter reads by quality and to implement custom trimming rules."
        },
        {
          heading: "Practical pipelines",
          content: "Example: Read FASTQ → filter by mean quality → collapse duplicates → write a deduplicated FASTA for downstream assembly or mapping."
        },
        {
          heading: "Exercises",
          content: "Write a script that reads a FASTQ and outputs a report: total reads, average length, mean quality distribution and top 10 most frequent sequences."
        }
      ]
    },
    {
      id: 6,
      title: "Lecture 6: Genomics Analysis with Python | Process GFF, BED, VCF & FASTA | Bioinformatics Ep. 6",
      videoId: "bIb6J1RW3TE",
      duration: "55m",
      subsections: [
        {
          heading: "Interval operations and intersection",
          content: "pybedtools makes it easy to find overlaps between features (e.g., peaks vs promoters), compute coverage, and perform set operations (subtract, merge)."
        },
        {
          heading: "Creating reproducible variant annotation pipelines",
          content: "Design a pipeline: VCF input → normalize (vt or bcftools) → annotate with ANNOVAR/Variant Effect Predictor or custom gene overlaps → produce annotated CSV for downstream analysis."
        },
        {
          heading: "Exercises",
          content: "Take a VCF and annotate each variant with nearest gene using pybedtools and a GFF; produce summary tables per gene listing variant counts and predicted consequences."
        }
      ]
    },
    {
      id: 7,
      title: "Lecture 7: Phylogenetics using Python | Build & Visualize Evolutionary Trees | Bioinformatics Ep. 7",
      videoId: "pFsERpMyLTE",
      duration: "60m",
      subsections: [
        {
          heading: "Workflow overview",
          content: "Sequence retrieval → multiple sequence alignment (MAFFT/Clustal called from Python) → tree inference (IQ-TREE, RAxML wrappers) → visualization (ETE Toolkit, matplotlib or plotly)."
        },
        {
          heading: "Using scikit-bio and ete3",
          content: "scikit-bio offers methods for distances and tree objects; ete3 provides visualization and tree manipulation utilities for annotating clades with metadata."
        },
        {
          heading: "Practical tips",
          content: "Automate alignment trimming (trimAl) if necessary, ensure sequences are homologous and comparable, and choose substitution models appropriate for the data."
        },
        {
          heading: "Exercises",
          content: "Fetch homologs for a gene family using Entrez, align with MAFFT via subprocess or Bio.AlignIO, run IQ-TREE to infer a tree, and visualize with ete3.annotate metadata."
        }
      ]
    },
    {
      id: 8,
      title: "Lecture 8: Proteomics Analysis using Python | Functional Annotation & Protein Data | Bioinformatics Ep. 8",
      videoId: "KUvvYfnOPmY",
      duration: "50m",
      subsections: [
        {
          heading: "Mass spec result parsing",
          content: "Parse common outputs (CSV, mzIdentML) and aggregate spectral counts or intensity measures into protein-level quantifications for downstream differential analysis."
        },
        {
          heading: "Functional enrichment",
          content: "Use Python libraries or REST APIs to perform GO/KEGG enrichment from lists of significant proteins, then visualize enriched terms with barplots or dotplots in matplotlib."
        },
        {
          heading: "Exercises",
          content: "Given a table of peptide-spectrum matches, aggregate to protein-level counts, normalize across samples, and run a simple differential abundance test using statsmodels or SciPy."
        }
      ]
    },
    {
      id: 9,
      title: "Lecture 9: Machine Learning in Bioinformatics using Python | Classification, Clustering & More | Ep. 9",
      videoId: "QvjLJA-qpYQ",
      duration: "55m",
      subsections: [
        {
          heading: "Unsupervised learning",
          content: "Clustering (k-means, hierarchical, DBSCAN) to discover subgroups in expression data or population structure; dimensionality reduction (PCA, t-SNE, UMAP) for visualization and feature reduction."
        },
        {
          heading: "Interpretability and reproducibility",
          content: "Feature importance (permutation importance, SHAP) helps interpret model decisions in a biological context; always report reproducible environments and random seeds."
        },
        {
          heading: "Exercises",
          content: "Using a public gene expression dataset, train a random forest classifier to distinguish case/control samples, report cross-validated accuracy, and list top predictive genes with feature importances."
        }
      ]
    }
  ]
};

// Master R for Bioinformatics Course
export const rCourse: CourseData = {
  id: "master-r-bioinformatics",
  title: "Master R for Bioinformatics",
  instructor: "R Statistics Expert",
  rating: "4.7",
  studentsCount: "15.2k",
  level: "Intermediate to Advanced",
  duration: "~8 lectures",
  language: "English",
  whatYouWillLearn: [
    "Master R programming for biological data analysis",
    "Work with Bioconductor packages",
    "Perform statistical analysis on genomic data",
    "Create publication-quality visualizations",
    "Build reproducible research workflows",
    "Analyze gene expression and variant data"
  ],
  sections: [
    {
      id: 1,
      title: "Lecture 1: Introduction to R for Bioinformatics | Basics and Applications | Bioinformatics Ep. 1",
      videoId: "1rwRHMmVAc0",
      duration: "60m",
      subsections: [
        {
          heading: "Choosing R and RStudio versions",
          content: "Install the latest stable release of R from CRAN for compatibility with most packages; for production pipelines consider reproducibility via pinned package versions. RStudio Desktop provides an IDE with console, script editor, environment pane, and integrated viewer—greatly improves productivity."
        },
        {
          heading: "Installation steps (Windows, macOS, Linux)",
          content: "Windows: download R installer from CRAN, run installer; download RStudio installer and run it. Optionally add R to PATH. macOS: install R from CRAN pkg, then RStudio dmg. For Apple Silicon, choose ARM builds or use Rosetta carefully for compatibility. Linux: use distro package manager for R (apt/yum) or install from CRAN repository; install RStudio .deb/.rpm or use community builds. On servers, use R in terminal and RStudio Server if needed."
        },
        {
          heading: "Configuring RStudio for bioinformatics",
          content: "Set CRAN mirror, configure package library paths, increase memory limits if necessary, and set default working directory for projects. Enable RMarkdown and knitr packages for reproducible reports; configure the integrated terminal to use preferred shell (bash)."
        },
        {
          heading: "Managing multiple R versions and package libraries",
          content: "Use renv for project-local package libraries and reproducibility; renv snapshot/restore captures exact package versions per project. On shared systems, prefer user-level libraries to avoid permission issues and keep environments isolated per project."
        },
        {
          heading: "Testing your installation",
          content: "Run basic commands (install.packages('BiocManager'); BiocManager::valid()) and load Bioconductor packages to ensure everything works. Test an example workflow: install DESeq2 via BiocManager::install(\"DESeq2\"), load it and run the example dataset to confirm successful setup."
        },
        {
          heading: "Troubleshooting",
          content: "Compilation errors on Linux often indicate missing system libraries; install development headers (libxml2-dev, libcurl4-openssl-dev, libssl-dev) as needed. On macOS, Xcode command line tools may be necessary for package compilation; on Windows, use Rtools to build packages from source."
        }
      ]
    },
    {
      id: 2,
      title: "Lecture 3: Installing Packages in RStudio | Bioinformatics Essentials | Ep. 3",
      videoId: "v9_Ab2zSND4",
      duration: "45m",
      subsections: [
        {
          heading: "renv for project reproducibility",
          content: "Initialize renv::init() in a project to create an isolated project library; use renv::snapshot() to capture package versions and renv::restore() to reinstall them elsewhere."
        },
        {
          heading: "Managing package versions and conflicts",
          content: "Keep package versions documented in DESCRIPTION or renv.lock; avoid global installs when working on multiple projects to prevent version clashes."
        },
        {
          heading: "Good practices",
          content: "Prefer explicit library() calls in scripts and RMarkdown to load required packages; check for missing packages at the script start and provide informative messages."
        }
      ]
    },
    {
      id: 3,
      title: "Lecture 4: Introduction to DESeq2 in R | RNA-Seq Differential Expression Analysis | Ep. 4",
      videoId: "kbKxdovZGL4",
      duration: "50m",
      subsections: [
        {
          heading: "Filtering and independant filtering",
          content: "DESeq2 applies independent filtering to improve power by removing very low-count genes; additional pre-filtering (e.g., rowSums(counts) >= N) can reduce runtime but be conservative."
        },
        {
          heading: "Diagnostics",
          content: "Inspect PCA of variance-stabilized transformed counts (vst() or rlog()) for batch effects and sample relationships. Check dispersion estimates and MA-plots for odd patterns."
        },
        {
          heading: "Multiple testing and interpretation",
          content: "Use adjusted p-values (Benjamini-Hochberg) to control false discovery rate; report fold change thresholds with adjusted p-value cutoffs for biologically meaningful hits."
        },
        {
          heading: "Practical tips",
          content: "Always record the exact DESeq2 version and session info; save DESeqDataSet objects and result tables for reproducibility and downstream enrichment analyses."
        }
      ]
    },
    {
      id: 4,
      title: "Lecture 5: DESeq2 RNA-Seq Analysis Step-by-Step in R | Practical Tutorial | Ep. 5",
      videoId: "xd1q0iiTXmE",
      duration: "55m",
      subsections: [
        {
          heading: "Quality control & reproducibility",
          content: "Save dds and result objects via saveRDS() and include sessionInfo() in reports. Use RMarkdown to combine code and figures into shareable reports."
        }
      ]
    },
    {
      id: 5,
      title: "Lecture 6: scRNA-Seq Analysis in R – Introduction & Theory | Single-Cell RNA-Seq Explained | Ep. 6",
      videoId: "4TEDcjWEoz0",
      duration: "60m",
      subsections: [
        {
          heading: "Statistical challenges",
          content: "Zero inflation and dropout require careful interpretation of differential expression; choose methods developed for scRNA-seq (MAST, edgeR adapted workflows, Seurat's in-built methods)."
        },
        {
          heading: "Exercises & conceptual tasks",
          content: "Explore a small scRNA-seq dataset: perform filtering, normalization, PCA, UMAP and clustering; identify top markers for each cluster and interpret their biological meaning."
        }
      ]
    },
    {
      id: 6,
      title: "Lecture 7: scRNA-Seq Analysis in R with Seurat | Full Hands-On Tutorial | Ep. 7",
      videoId: "xTuM3pYA14s",
      duration: "65m",
      subsections: [
        {
          heading: "Seurat overview and object structure",
          content: "Seurat is a comprehensive R toolkit for single-cell genomics; central object is a SeuratObject that holds raw counts, normalized data, dimensionality reductions, and metadata."
        },
        {
          heading: "Integration and batch correction",
          content: "Use integration anchors (FindIntegrationAnchors and IntegrateData) or Harmony/Seurat wrappers to align datasets across batches or modalities."
        },
        {
          heading: "Downstream analyses",
          content: "Pseudotime/trajectory: use Monocle, Slingshot, or Seurat integrations for trajectory inference; label transfer and cell type annotation via reference datasets."
        },
        {
          heading: "Visualization and reporting",
          content: "Use DimPlot for UMAP/t-SNE, VlnPlot for feature distributions, and DotPlot/FeaturePlot for marker expression; export plots and include in RMarkdown reports."
        },
        {
          heading: "Exercises",
          content: "Perform a full Seurat pipeline on a public dataset: preprocessing, clustering, marker discovery, and annotate clusters using canonical markers or label transfer."
        }
      ]
    },
    {
      id: 7,
      title: "Lecture 8: Convert Gene IDs to Gene Symbols in R | Annotation Tutorial | Ep. 8",
      videoId: "KRaVMMNQJ30",
      duration: "50m",
      subsections: [
        {
          heading: "Why gene ID conversion matters",
          content: "Different tools and databases use different identifiers (Ensembl IDs, Entrez IDs, RefSeq IDs, gene symbols). Consistent IDs are required for merging datasets and functional annotation."
        },
        {
          heading: "Handling ambiguous mappings",
          content: "Some IDs map to multiple symbols or vice versa—decide on a strategy: keep first match, collapse duplicates, or mark ambiguous mappings for manual curation."
        },
        {
          heading: "Batch annotation workflows",
          content: "Build a mapping table once and cache it for reuse to avoid repeated remote calls; use biomaRt with caching or store mapping as RDS for projects."
        },
        {
          heading: "Exercises",
          content: "Take a list of Ensembl gene IDs from a differential expression result and map them to HGNC symbols using biomaRt, then produce a table with gene symbol, log2FoldChange and adjusted p-value."
        }
      ]
    },
    {
      id: 8,
      title: "Lecture 9: Data Visualization with ggplot2 in R | Bioinformatics Plots | Ep. 9",
      videoId: "g6vy3DinY3Q",
      duration: "55m",
      subsections: [
        {
          heading: "Why ggplot2 for bioinformatics",
          content: "ggplot2 uses a grammar of graphics enabling consistent, declarative plotting—very powerful for complex multi-panel figures required in publications and presentations."
        },
        {
          heading: "Basic components of a ggplot",
          content: "Data, aesthetic mappings (aes), and geometric objects (geom_point, geom_line, geom_bar). Layers and themes allow customization and consistent styling across plots."
        },
        {
          heading: "Exercises",
          content: "Using DESeq2 results, create: an MA-plot highlighting significant genes, a volcano plot with labeled top hits, and a PCA plot of VST-transformed data colored by condition and with sample labels."
        }
      ]
    }
  ]
};

// RNA-Seq Data Analysis Course
export const rnaseqCourse: CourseData = {
  id: "rnaseq-data-analysis",
  title: "RNA-Seq Data Analysis",
  instructor: "Genomics Analysis Expert",
  rating: "4.9",
  studentsCount: "18.7k",
  level: "Advanced",
  duration: "~8 lectures",
  language: "English",
  whatYouWillLearn: [
    "Master complete RNA-Seq analysis pipeline",
    "Perform quality control and preprocessing",
    "Execute differential gene expression analysis",
    "Interpret and visualize results",
    "Work with large-scale genomic datasets",
    "Apply statistical methods for gene expression"
  ],
  sections: [
    {
      id: 1,
      title: "Lecture 1: Introduction to RNA-Seq Analysis",
      videoId: "FCMWcsI7veA",
      duration: "70m",
      subsections: [
        {
          heading: "Understanding RNA-Seq technology",
          content: "Learn the principles of RNA sequencing and its applications in gene expression analysis."
        },
        {
          heading: "Analysis pipeline overview",
          content: "Understand the complete workflow from raw reads to biological insights."
        }
      ]
    },
    {
      id: 2,
      title: "Lecture 2: Quality Control and Preprocessing",
      videoId: "ek7fx4AJouM",
      duration: "75m",
      subsections: [
        {
          heading: "Quality assessment tools",
          content: "Use FastQC and other tools to assess read quality and identify potential issues."
        },
        {
          heading: "Trimming and filtering",
          content: "Learn to clean and prepare reads for downstream analysis using appropriate tools."
        }
      ]
    },
    {
      id: 3,
      title: "Lecture 3: Read Alignment and Quantification",
      videoId: "AFy5JrffrFc",
      duration: "80m",
      subsections: [
        {
          heading: "Alignment strategies",
          content: "Learn to align RNA-Seq reads to reference genomes using appropriate aligners."
        },
        {
          heading: "Gene expression quantification",
          content: "Quantify gene expression levels from aligned reads using feature counting methods."
        }
      ]
    },
    {
      id: 4,
      title: "Lecture 4: Differential Expression Analysis",
      videoId: "XRKJxiEMblE",
      duration: "85m",
      subsections: [
        {
          heading: "Statistical analysis methods",
          content: "Perform differential gene expression analysis using DESeq2, edgeR, or similar tools."
        },
        {
          heading: "Multiple testing correction",
          content: "Apply appropriate multiple testing corrections to control false discovery rates."
        }
      ]
    },
    {
      id: 5,
      title: "Lecture 5: Functional Enrichment Analysis",
      videoId: "Wf6TRFiLrpw",
      duration: "70m",
      subsections: [
        {
          heading: "Gene set enrichment",
          content: "Perform functional enrichment analysis to understand biological pathways."
        },
        {
          heading: "GO and KEGG analysis",
          content: "Analyze Gene Ontology and KEGG pathway enrichment in differentially expressed genes."
        }
      ]
    },
    {
      id: 6,
      title: "Lecture 6: Visualization and Interpretation",
      videoId: "D4HPBwNj37w",
      duration: "75m",
      subsections: [
        {
          heading: "Creating publication-quality plots",
          content: "Generate volcano plots, MA plots, and heatmaps for RNA-Seq results."
        },
        {
          heading: "Results interpretation",
          content: "Learn to interpret and communicate RNA-Seq analysis results effectively."
        }
      ]
    },
    {
      id: 7,
      title: "Lecture 7: Advanced Topics and Troubleshooting",
      videoId: "k-aknXeZ1fY",
      duration: "65m",
      subsections: [
        {
          heading: "Batch effect correction",
          content: "Identify and correct for batch effects in RNA-Seq data analysis."
        },
        {
          heading: "Common issues and solutions",
          content: "Troubleshoot common problems in RNA-Seq analysis workflows."
        }
      ]
    },
    {
      id: 8,
      title: "Lecture 8: Reproducible Analysis Workflows",
      videoId: "DDfTd6D17so",
      duration: "60m",
      subsections: [
        {
          heading: "Workflow management",
          content: "Create reproducible and scalable RNA-Seq analysis workflows."
        },
        {
          heading: "Best practices",
          content: "Implement best practices for RNA-Seq data analysis and reporting."
        }
      ]
    }
  ]
};

// Variant Calling Course
export const variantCallingCourse: CourseData = {
  id: "variant-calling-linux",
  title: "Variant Calling in Linux",
  instructor: "Genomics Pipeline Expert",
  rating: "4.8",
  studentsCount: "11.4k",
  level: "Advanced",
  duration: "~9 lectures",
  language: "English",
  whatYouWillLearn: [
    "Master variant calling pipelines",
    "Work with BAM files and reference genomes",
    "Perform quality filtering and annotation",
    "Understand variant calling algorithms",
    "Build reproducible analysis workflows",
    "Interpret variant calling results"
  ],
  sections: [
    {
      id: 1,
      title: "Lecture 1: Introduction to Variant Calling",
      videoId: "y2QakMWs1E4",
      duration: "55m",
      subsections: [
        {
          heading: "Understanding genetic variants",
          content: "Learn about SNPs, indels, and other genetic variants and their biological significance."
        },
        {
          heading: "Variant calling workflow overview",
          content: "Understand the complete pipeline from aligned reads to annotated variants."
        }
      ]
    },
    {
      id: 2,
      title: "Lecture 2: Read Alignment and Preprocessing",
      videoId: "FweEw6l8Www",
      duration: "60m",
      subsections: [
        {
          heading: "Read alignment strategies",
          content: "Learn to align sequencing reads to reference genomes using appropriate tools."
        },
        {
          heading: "BAM file processing",
          content: "Master BAM file manipulation, sorting, indexing, and quality control."
        }
      ]
    },
    {
      id: 3,
      title: "Lecture 3: Variant Calling Algorithms",
      videoId: "533t5t-eQIc",
      duration: "65m",
      subsections: [
        {
          heading: "SNP and indel calling",
          content: "Learn about different variant calling algorithms and their applications."
        },
        {
          heading: "Quality score interpretation",
          content: "Understand variant quality scores and filtering strategies."
        }
      ]
    },
    {
      id: 4,
      title: "Lecture 4: Quality Control and Filtering",
      videoId: "O8GXPRpSXVQ",
      duration: "70m",
      subsections: [
        {
          heading: "Variant quality metrics",
          content: "Learn to assess variant quality using various statistical measures."
        },
        {
          heading: "Filtering strategies",
          content: "Implement effective filtering strategies to remove false positive variants."
        }
      ]
    },
    {
      id: 5,
      title: "Lecture 5: Variant Annotation",
      videoId: "FWcjbzu4cIo",
      duration: "60m",
      subsections: [
        {
          heading: "Functional annotation",
          content: "Annotate variants with functional consequences and population frequencies."
        },
        {
          heading: "Database integration",
          content: "Integrate variant data with public databases and annotation resources."
        }
      ]
    },
    {
      id: 6,
      title: "Lecture 6: Advanced Variant Analysis",
      videoId: "_k_Zx2-CyZc",
      duration: "75m",
      subsections: [
        {
          heading: "Structural variant calling",
          content: "Learn to identify structural variants and copy number variations."
        },
        {
          heading: "Population genetics analysis",
          content: "Perform population-level variant analysis and association studies."
        }
      ]
    },
    {
      id: 7,
      title: "Lecture 7: Visualization and Interpretation",
      videoId: "sR25uw5cAH8",
      duration: "55m",
      subsections: [
        {
          heading: "Variant visualization tools",
          content: "Use IGV and other tools to visualize variants in genomic context."
        },
        {
          heading: "Results interpretation",
          content: "Learn to interpret variant calling results and identify clinically relevant variants."
        }
      ]
    },
    {
      id: 8,
      title: "Lecture 8: Workflow Automation and Reproducibility",
      videoId: "C48Y2Zq-T08",
      duration: "65m",
      subsections: [
        {
          heading: "Pipeline development",
          content: "Create automated variant calling pipelines using workflow management tools."
        },
        {
          heading: "Reproducible analysis",
          content: "Implement best practices for reproducible variant calling analysis."
        }
      ]
    },
    {
      id: 9,
      title: "Lecture 9: Troubleshooting and Best Practices",
      videoId: "4LrURtbw4X8",
      duration: "50m",
      subsections: [
        {
          heading: "Common issues and solutions",
          content: "Troubleshoot common problems in variant calling workflows."
        },
        {
          heading: "Performance optimization",
          content: "Optimize variant calling pipelines for performance and resource usage."
        }
      ]
    }
  ]
};

// Export all courses
export const allCourses: CourseData[] = [
  bioinformaticsCourse,
  bashCourse,
  biopythonCourse,
  rCourse,
  rnaseqCourse,
  variantCallingCourse
];
