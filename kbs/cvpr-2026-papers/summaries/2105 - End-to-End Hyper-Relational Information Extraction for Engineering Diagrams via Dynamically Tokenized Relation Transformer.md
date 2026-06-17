---
doc_type: short
full_text: sources/2105 - End-to-End Hyper-Relational Information Extraction for Engineering Diagrams via Dynamically Tokenized Relation Transformer.md
---

# 2105. End-to-End Hyper-Relational Information Extraction for Engineering Diagrams via Dynamically Tokenized Relation Transformer

**Source type:** CVPR 2026 accepted paper
**Paper title:** End-to-End Hyper-Relational Information Extraction for Engineering Diagrams via Dynamically Tokenized Relation Transformer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bai_End-to-End_Hyper-Relational_Information_Extraction_for_Engineering_Diagrams_via_Dynamically_Tokenized_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bai_End-to-End_Hyper-Relational_Information_Extraction_for_Engineering_Diagrams_via_Dynamically_Tokenized_CVPR_2026_paper.pdf

## Abstract-backed summary

Engineering diagrams are the core carriers of technical information in industrial contexts, where
the pressing demand for their digitization from industrial sectors has driven great advancements in
related research domains. However, existing research still suffers from three limitations. Firstly,
the detection of symbols, lines, and texts typically involves multiple independent models, resulting
in cumbersome workflows. In addition, high-resolution diagrams often impose an excessive
computational cost on existing models. Moreover, parsing frameworks solely based on object detection
can merely localize component positions, yet fail to capture the topological connection semantics
and structured knowledge among components, thus offering limited convenience for industrial
applications. To address these issues, we propose an end-to-end information extraction framework
based on the Dynamically Tokenized Relation Transformer (DTRT), which can dynamically reduce
received image tokens, filter redundant information, and efficiently extract structural knowledge to
construct hyper-relational knowledge graphs. We practiced our model on piping and instrumentation
diagrams (P&IDs) and electrical diagrams (EDs): the former are widely used in chemical engineering
enterprises, while the latter are employed to describe circuit systems. DTRT achieves an R@1000
accuracy of 94.84% on PIDs and R@200 accuracy of 92.52% on EDs with a significantly reduced
computational cost. Our code is available at
https://github.com/Tianyou-Bai/DTRT-Diagram-Parsing-in-Scene-Graph.

## Key concepts

- [[concepts/chart-understanding|Chart Understanding]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/2105 - End-to-End Hyper-Relational Information Extraction for Engineering Diagrams via Dynamically Tokenized Relation Transformer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bai, Tianyou, Zhang, Yan-Ming, Zhang, Zixiang, Zhou, Jibin, Yin, Fei, Liu, Cheng-Lin

