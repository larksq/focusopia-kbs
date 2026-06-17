---
doc_type: short
full_text: sources/1169 - UltraHiT - A Hierarchical Transformer Architecture for Generalizable Internal Carotid Artery Robotic Ultrasonography.md
---

# 1169. UltraHiT: A Hierarchical Transformer Architecture for Generalizable Internal Carotid Artery Robotic Ultrasonography

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** UltraHiT: A Hierarchical Transformer Architecture for Generalizable Internal Carotid Artery Robotic Ultrasonography
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.13832v2
- PDF: https://arxiv.org/pdf/2509.13832v2

## Abstract-backed summary

Carotid ultrasound is crucial for the assessment of cerebrovascular health, particularly the
internal carotid artery (ICA). While previous research has explored automating carotid ultrasound,
none has tackled the challenging ICA. This is primarily due to its deep location, tortuous course,
and significant individual variations, which greatly increase scanning complexity. To address this,
we propose a Hierarchical Transformer-based decision architecture, namely UltraHiT, that integrates
high-level variation assessment with low-level action decision. Our motivation stems from
conceptualizing individual vascular structures as morphological variations derived from a standard
vascular model. The high-level module identifies variation and switches between two low-level
modules: an adaptive corrector for variations, or a standard executor for normal cases.
Specifically, both the high-level module and the adaptive corrector are implemented as causal
transformers that generate predictions based on the historical scanning sequence. To ensure
generalizability, we collected the first large-scale ICA scanning dataset comprising 164
trajectories and 72K samples from 28 subjects of both genders. Based on the above innovations, our
approach achieves a 95% success rate in locating the ICA on unseen individuals, outperforming
baselines and demonstrating its effectiveness. Our code will be released after acceptance.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/high-level|High Level]]
- [[concepts/low-level|Low Level]]
- [[concepts/that-integrates|That Integrates]]

## Source note

- [[sources/1169 - UltraHiT - A Hierarchical Transformer Architecture for Generalizable Internal Carotid Artery Robotic Ultrasonography]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Teng Wang, Haojun Jiang, Yuxuan Wang, Zhenguo Sun, Xiangjie Yan, Xiang Li, Gao Huang

