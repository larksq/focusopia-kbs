---
doc_type: short
full_text: sources/2586 - RealBirdID - Benchmarking Bird Species Identification in the Era of MLLMs.md
---

# 2586. RealBirdID: Benchmarking Bird Species Identification in the Era of MLLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** RealBirdID: Benchmarking Bird Species Identification in the Era of MLLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lawrence_RealBirdID_Benchmarking_Bird_Species_Identification_in_the_Era_of_MLLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lawrence_RealBirdID_Benchmarking_Bird_Species_Identification_in_the_Era_of_MLLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Fine-grained bird species identification in the wild is frequently unanswerable from a single image:
key cues may be non-visual (e.g. vocalization), or obscured due to occlusion, camera angle, or low
resolution. Yet today's multimodal systems are typically judged on answerable, in-schema cases,
encouraging confident guesses rather than principled abstention. We propose the RealBirdID
benchmark: given an image of a bird, a system should either answer with a species or abstain with a
concrete, evidence-based rationale: "requires vocalization," "low quality image," or "view
obstructed". For each genus, the dataset includes a validation split composed of curated
unanswerable examples with labeled rationales, paired with a companion set of clearly answerable
instances. We find that (1) the species identification on the answerable set is challenging for a
variety of open-source and proprietary models (\leq13% accuracy for MLLMs including GPT-5 and
Gemini-2.5 Pro), (2) models with greater classification ability are not necessarily more calibrated
to abstain from unanswerable examples, and (3) that MLLMs generally fail at providing correct
reasons even when they do abstain. RealBirdID establishes a focused target for abstention-aware
fine-grained recognition and a recipe for measuring progress.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/2586 - RealBirdID - Benchmarking Bird Species Identification in the Era of MLLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lawrence, Logan, Saha, Oindrila, Daroya, Rangel, Chasmai, Mustafa, Liu, Wuao, Hamilton, Max, Sun, Aaron, Jeong, Seoyun, Delattre, Fabien, Maji, Subhransu, Van Horn, Grant

