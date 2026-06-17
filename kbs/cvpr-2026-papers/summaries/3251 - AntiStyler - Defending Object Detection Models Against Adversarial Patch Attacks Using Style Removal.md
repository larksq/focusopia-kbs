---
doc_type: short
full_text: sources/3251 - AntiStyler - Defending Object Detection Models Against Adversarial Patch Attacks Using Style Removal.md
---

# 3251. AntiStyler: Defending Object Detection Models Against Adversarial Patch Attacks Using Style Removal

**Source type:** CVPR 2026 accepted paper
**Paper title:** AntiStyler: Defending Object Detection Models Against Adversarial Patch Attacks Using Style Removal
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yankelev_AntiStyler_Defending_Object_Detection_Models_Against_Adversarial_Patch_Attacks_Using_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yankelev_AntiStyler_Defending_Object_Detection_Models_Against_Adversarial_Patch_Attacks_Using_CVPR_2026_paper.pdf

## Abstract-backed summary

Adversarial patch attacks pose a significant threat to the reliability of object detection (OD)
models, particularly in real-time security applications. Although several defenses have been
proposed, they often suffer from two limitations: 1) reduced performance on benign images, and 2)
impractical processing time for real-time OD applications. In this paper, we present AntiStyler, a
novel and rapid defense against adversarial patches. Given an input image, AntiStyler identifies and
masks pixels that exhibit a "random" style associated with adversarial attacks and uses a series of
spatial filters to enhance the mask and remove unwanted noise, efficiently masking adversarial
patches. AntiStyler features model-, patch-, and attack-agnostic capabilities and does not require
any training, making it a fully agnostic zero-shot defense against adversarial patch attacks. Our
evaluation on the COCO, INRIA, Superstore, and APRICOT datasets, with both digital and physical
attacks, demonstrates AntiStyler's state-of-the-art robustness (improving adversarial performance by
8-15 mAP%) without compromising the original performance on benign images. Additionally, unlike most
existing defenses, AntiStyler can process 10-12 frames per second (FPS), making it efficient and
relevant for real-time OD applications.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/3251 - AntiStyler - Defending Object Detection Models Against Adversarial Patch Attacks Using Style Removal]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yankelev, Idan, Grolman, Edita, Levi, Yarin Yerushalmi, Giloni, Amit, Hofman, Omer, Shimizu, Toshiya, Elovici, Yuval, Shabtai, Asaf

