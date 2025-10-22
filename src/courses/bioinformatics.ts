export interface CourseSubsection {
  heading: string;
  content: string;
}

export interface CourseSection {
  id: number;
  title: string;
  videoId: string;
  duration?: string;
  subsections: CourseSubsection[];
}

export interface CourseData {
  id: string; // slug used in URL
  title: string;
  instructor?: string;
  rating?: string;
  studentsCount?: string;
  level?: string;
  duration?: string;
  language?: string;
  sections: CourseSection[];
  whatYouWillLearn?: string[];
}

// Source: src/courses/Roadmap to Bioinformatics Complete Learning Series.html
export const bioinformaticsCourse: CourseData = {
  id: "bioinformatics-roadmap",
  title: "Roadmap to Bioinformatics Complete Learning Series",
  instructor: "",
  rating: "4.8",
  studentsCount: "10k",
  level: "Beginner to Intermediate",
  duration: "~6 lectures",
  language: "English",
  whatYouWillLearn: [
    "Understand the foundations and scope of bioinformatics",
    "Explore job market, roles, and earning potential",
    "Differentiate key 'omics' subfields and their applications",
    "Compare career paths across academia, industry, and government",
    "Plan a personal learning and career strategy",
    "Grasp end-to-end bioinformatics analysis pipelines"
  ],
  sections: [
    {
      id: 1,
      title: "Lecture 1: Introduction to Bioinformatics Field",
      videoId: "LLA6vo4XN5o",
      subsections: [
        {
          heading: "The Genesis and Definition of Bioinformatics",
          content:
            "Bioinformatics develops and applies computational methods to analyze large-scale biological data. It emerged from the data explosion in modern biology and became indispensable with milestones like the Human Genome Project, which cemented computational analysis as core to biological discovery."
        },
        {
          heading: "The Interdisciplinary Core and Key Applications",
          content:
            "Combining computer science, statistics, and molecular biology, bioinformatics powers genomics, proteomics, personalized medicine, drug discovery, evolutionary studies, agriculture, and environmental science through scalable data analysis and interpretation."
        }
      ]
    },
    {
      id: 2,
      title: "Lecture 2: Is Bioinformatics a Paying Field?",
      videoId: "_-sCf7IhU2I",
      subsections: [
        {
          heading: "Analyzing the Job Market and Demand",
          content:
            "Demand for bioinformaticians continues to grow across academia, industry, and healthcare, driven by massive omics datasets requiring expert analysis and tooling. Roles include Bioinformatics Scientist, Computational Biologist, and Clinical Bioinformatician."
        },
        {
          heading: "Salary Trends and Required Skills",
          content:
            "Compensation is competitive and scales with expertise. Core skills include Python/R, statistics and ML, domain biology, toolchains (e.g., BLAST, GATK), cloud/HPC, and software engineering practices for scalable, reproducible analyses."
        }
      ]
    },
    {
      id: 3,
      title: "Lecture 3: Bioinformatics Subfields Explained",
      videoId: "OM6ogpPyhpQ",
      subsections: [
        {
          heading: "The 'Omics' Revolution: Genomics, Proteomics, and Transcriptomics",
          content:
            "Genomics maps and interprets genomes; transcriptomics quantifies RNA expression; proteomics identifies and measures proteins—together providing multi-layered insight into cellular function and disease."
        },
        {
          heading: "Integrating the Data: Specialized and Systems-Level Views",
          content:
            "Metabolomics and cancer genomics expand scope; systems biology integrates multi-omics data to model and predict complex biological networks and processes."
        }
      ]
    },
    {
      id: 4,
      title: "Lecture 4: Career Pathways: Academia, Industry & Government",
      videoId: "8Uvvzk4jqiU",
      subsections: [
        {
          heading: "The Academic Pathway: A Quest for Knowledge",
          content:
            "Academia emphasizes fundamental research, publishing, teaching, and grant funding. Pros include intellectual freedom; cons include competition for positions and funding pressures."
        },
        {
          heading: "The Industry and Government Pathways: Application and Public Service",
          content:
            "Industry focuses on product-driven R&D with cross-functional teams and higher compensation; government roles offer stability and broad public impact, with larger-scale initiatives and databases."
        }
      ]
    },
    {
      id: 5,
      title: "Lecture 5: Choosing the Right Path for Your Career",
      videoId: "Z1T_EfUHOXo",
      subsections: [
        {
          heading: "The Foundation: Self-Assessment of Skills and Interests",
          content:
            "Inventory strengths across programming, statistics/ML, and biology, and reflect on preferred environments (research freedom vs product outcomes vs public service)."
        },
        {
          heading: "Strategic Exploration and Decision-Making",
          content:
            "Pursue courses, internships, networking, and informational interviews; build a decision matrix weighing salary, freedom, stability, and growth to guide initial choices."
        }
      ]
    },
    {
      id: 6,
      title: "Lecture 6: Bioinformatics Data Analysis Insights",
      videoId: "WfMy7AkEPEI",
      subsections: [
        {
          heading: "From Raw Data to Biological Insight",
          content:
            "Pipelines progress from QC and preprocessing to alignment/quantification, variant calling or identification, statistical analysis, enrichment, and visualization to derive insight."
        },
        {
          heading: "Tool Development: Reproducibility and Scale",
          content:
            "Tool-building uses Python/R and engineering best practices (testing, containers) to ensure reproducibility and scalability across growing, heterogeneous datasets."
        }
      ]
    }
  ]
};




