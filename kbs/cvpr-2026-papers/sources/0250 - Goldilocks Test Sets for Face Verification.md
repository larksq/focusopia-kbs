---
doc_type: source
venue: CVPR 2026
paper_index: 250
---

# 0250. Goldilocks Test Sets for Face Verification

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Goldilocks_Test_Sets_for_Face_Verification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Goldilocks_Test_Sets_for_Face_Verification_CVPR_2026_paper.pdf
- Authors: Wu, Haiyu, Tian, Sicong, Bhatta, Aman, Gutierrez, Jacob, Bezold, Grace, Argueta, Genesis, Ricanek, Karl, King, Michael C., Bowyer, Kevin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0250 - Goldilocks Test Sets for Face Verification]]

## Concepts

- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]

## Abstract

Reported face verification accuracy has reached a plateau on current well-known test sets. As a
result, some difficult test sets have been assembled by reducing the image quality or adding
artifacts to the image. However, we argue that test sets can be challenging without artificially
reducing the image quality because the face recognition (FR) models suffer from correctly
recognizing 1) the pairs from the same identity (i.e., genuine pairs) with a large face attribute
difference, 2) the pairs from different identities (i.e., impostor pairs) with a small face
attribute difference, and 3) the pairs of similar-looking identities (e.g., twins and relatives). We
propose three challenging test sets to reveal important but ignored weaknesses of the existing FR
algorithms. To challenge models on variation of facial attributes, we propose Hadrian and Eclipse to
address facial hair differences and face exposure differences. The images in both test sets are
high-quality and collected in a controlled environment. To challenge FR models on similar-looking
persons, we propose ND-Twins, which contains images from a dedicated twins dataset. The LFW test
protocol is used to structure the proposed test sets. Moreover, we introduce additional rules to
assemble "Goldilocks1" level test sets, including 1) restricted number of occurrence of hard
samples, 2) equal chance evaluation across demographic groups, and 3) constrained identity overlap
across validation folds. Quantitatively, without further processing the images, the proposed test
sets have on-par or higher difficulties than the existing test sets that add artifacts to the
images. The datasets are available at: h
ttps://github.com/HaiyuWu/SOTA-Face-Recognition-Train-and-Test.

