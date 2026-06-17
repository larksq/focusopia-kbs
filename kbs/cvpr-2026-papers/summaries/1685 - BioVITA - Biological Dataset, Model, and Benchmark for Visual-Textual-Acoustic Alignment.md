---
doc_type: short
full_text: sources/1685 - BioVITA - Biological Dataset, Model, and Benchmark for Visual-Textual-Acoustic Alignment.md
---

# 1685. BioVITA: Biological Dataset, Model, and Benchmark for Visual-Textual-Acoustic Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** BioVITA: Biological Dataset, Model, and Benchmark for Visual-Textual-Acoustic Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shinoda_BioVITA_Biological_Dataset_Model_and_Benchmark_for_Visual-Textual-Acoustic_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shinoda_BioVITA_Biological_Dataset_Model_and_Benchmark_for_Visual-Textual-Acoustic_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding animal species from multimodal data poses an emerging challenge at the intersection of
computer vision and ecology.While recent biological models, such as BioCLIP, have demonstrated
strong alignment between images and textual taxonomic information for species identification, the
integration of the audio modality remains an open problem. We propose BioVITA, a novel
visual-textual-acoustic alignment framework for biological applications. BioVITA involves (i) a
training dataset, (ii) a representation model, and (iii) a retrieval benchmark. First, we construct
a large-scale training dataset comprising 1.3 million audio clips and 2.3 million images, covering
14,133 species annotated with 34 ecological trait labels. Second, building upon BioCLIP2, we
introduce a two-stage training framework to effectively align audio representations with visual and
textual representations. Third, we develop a cross-modal retrieval benchmark that covers all
possible directional retrieval across the three modalities (i.e., image-to-audio, audio-to-text,
text-to-image, and their reverse directions), with three taxonomic levels: Family, Genus, and
Species. Extensive experiments demonstrate that our model learns a unified representation space that
captures species-level semantics beyond taxonomy, advancing multimodal biodiversity understanding.
The project page is available at: https://dahlian00.github.io/BioVITA_Page/

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-learning|Preference Learning]]

## Source note

- [[sources/1685 - BioVITA - Biological Dataset, Model, and Benchmark for Visual-Textual-Acoustic Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shinoda, Risa, Shiohara, Kaede, Inoue, Nakamasa, Saito, Kuniaki, Santo, Hiroaki, Okura, Fumio

