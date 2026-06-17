---
doc_type: short
full_text: sources/3952 - PETAR - Localized Findings Generation with Mask-Aware Vision-Language Modeling for PET Automated Reporting.md
---

# 3952. PETAR: Localized Findings Generation with Mask-Aware Vision-Language Modeling for PET Automated Reporting

**Source type:** CVPR 2026 accepted paper
**Paper title:** PETAR: Localized Findings Generation with Mask-Aware Vision-Language Modeling for PET Automated Reporting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Maqbool_PETAR_Localized_Findings_Generation_with_Mask-Aware_Vision-Language_Modeling_for_PET_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Maqbool_PETAR_Localized_Findings_Generation_with_Mask-Aware_Vision-Language_Modeling_for_PET_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating automated reports for 3D positron emission tomography (PET) is an important and
challenging task in medical imaging. PET plays a vital role in oncology, but automating report
generation is difficult due to the complexity of whole-body 3D volumes, the wide range of potential
clinical findings, and the limited availability of annotated datasets. To address these challenges,
we introduce PETARSeg-11K, the first large-scale, publicly available dataset that provides
lesion-level correspondence between 3D PET/CT volumes and free-text radiological findings. It
comprises 11,356 lesion descriptions paired with 3D segmentations. Second, we propose PETAR-4B, a 3D
vision-language model designed for mask-aware, spatially grounded PET/CT reporting. PETAR-4B jointly
encodes PET, CT, and 3D lesion segmentation masks, using a 3D focal prompt to capture fine-grained
details of lesions that normally comprise less than 0.1% of the volume. Evaluations using automated
metrics show PETAR-4B substantially outperforming all 2D and 3D baselines. A human study involving
five physicians---the first of its kind for automated PET reporting---confirms the model's clinical
utility and establishes correlations between automated metrics and expert judgment. This work
provides a foundational dataset and a novel architecture, advancing 3D medical vision-language
understanding in PET. Project link: https://github.com/DanyalMaq/petar-release/

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3952 - PETAR - Localized Findings Generation with Mask-Aware Vision-Language Modeling for PET Automated Reporting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Maqbool, Danyal, Lee, Changhee, Huemann, Zachary, Church, Samuel D., Larson, Matthew E., Perlman, Scott B., Romero, Tomas A., Warner, Joshua D., Lubner, Meghan, Tie, Xin, Merkow, Jameson, Hu, Junjie, Cho, Steve Y., Bradshaw, Tyler J.

