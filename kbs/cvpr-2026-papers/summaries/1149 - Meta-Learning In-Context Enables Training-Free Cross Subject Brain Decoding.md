---
doc_type: short
full_text: sources/1149 - Meta-Learning In-Context Enables Training-Free Cross Subject Brain Decoding.md
---

# 1149. Meta-Learning In-Context Enables Training-Free Cross Subject Brain Decoding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Meta-Learning In-Context Enables Training-Free Cross Subject Brain Decoding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nan_Meta-Learning_In-Context_Enables_Training-Free_Cross_Subject_Brain_Decoding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nan_Meta-Learning_In-Context_Enables_Training-Free_Cross_Subject_Brain_Decoding_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual decoding from brain signals is a key challenge at the intersection of computer vision and
neuroscience, requiring methods that bridge neural representations and computational models of
vision. A field-wide goal is to achieve generalizable, cross-subject models. A major obstacle
towards this goal is the substantial variability in neural representations across individuals, which
has so far required training bespoke models or fine-tuning separately for each subject. To address
this challenge, we introduce a meta-optimized approach for semantic visual decoding from fMRI that
**generalizes to novel subjects without any fine-tuning**. By simply conditioning on a small set of
image-brain activation examples from the new individual, our model rapidly infers their unique
neural encoding patterns to facilitate robust and efficient visual decoding. Our approach is
explicitly optimized for in-context learning of the new subject's encoding model and performs
decoding by hierarchical inference, inverting the encoder. First, for multiple brain regions, we
estimate the per-voxel visual response encoder parameters by constructing a context over multiple
stimuli and responses. Second, we construct a context consisting of encoder parameters and response
values over multiple voxels to perform aggregated functional inversion. We demonstrate strong
cross-subject and cross-scanner generalization across diverse visual backbones without retraining or
fine-tuning. Moreover, our approach requires neither anatomical alignment nor stimulus overlap. This
work is a critical step towards a generalizable foundation model for non-invasive brain decoding.

## Key concepts

- [[concepts/brain-imaging-analysis|Brain Imaging Analysis]]
- [[concepts/fmri-decoding|fMRI Decoding]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/1149 - Meta-Learning In-Context Enables Training-Free Cross Subject Brain Decoding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nan, Mu, Yu, Muquan, Mai, Weijian, Prince, Jacob S., Adeli, Hossein, Zhang, Rui, Cao, Jiahang, Becker, Benjamin, Pyles, John A., Henderson, Margaret M., Song, Chunfeng, Kriegeskorte, Nikolaus, Tarr, Michael J., Hu, Xiaoqing, Luo, Andrew F.

