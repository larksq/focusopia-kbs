---
doc_type: short
full_text: sources/0212 - Does YOLO Really Need to See Every Training Image in Every Epoch?.md
---

# 0212. Does YOLO Really Need to See Every Training Image in Every Epoch?

**Source type:** CVPR 2026 accepted paper
**Paper title:** Does YOLO Really Need to See Every Training Image in Every Epoch?
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_Does_YOLO_Really_Need_to_See_Every_Training_Image_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_Does_YOLO_Really_Need_to_See_Every_Training_Image_in_CVPR_2026_paper.pdf

## Abstract-backed summary

YOLO detectors are known for their fast inference speed, yet training them remains unexpectedly
time-consuming due to their exhaustive pipeline that processes every training image in every epoch,
even when many images have already been sufficiently learned. This stands in clear contrast to the
efficiency suggested by the "You Only Look Once" philosophy. This naturally raises an important
question: Does YOLO really need to see every training image in every epoch? To explore this, we
propose an Anti-Forgetting Sampling Strategy (AFSS) that dynamically determines which images should
be used and which can be skipped during each epoch, allowing the detector to learn more effectively
and efficiently. Specifically, AFSS measures the learning sufficiency of each training image as the
minimum of its detection recall and precision, and dynamically categorizes training images into
easy, medium, or hard levels accordingly. Easy training images are sparsely resampled during
training in a continuous review manner, with priority given to those that have not been used for a
long time to reduce redundancy and prevent forgetting. Moderate training images are partially
selected, prioritizing recently unused ones and randomly choosing the rest from unselected images to
ensure coverage and prevent forgetting. Hard training images are fully sampled in every epoch to
ensure sufficient learning. The learning sufficiency of each training image is periodically updated,
enabling detectors to adaptively shift its focus toward the informative training images over time
while progressively discarding redundant ones. On widely used natural image detection benchmarks (MS
COCO 2017 and PASCAL VOC 2007) and remote sensing detection datasets (DOTA-v1.0 and DIOR-R), AFSS
achieves more than 1.43x training speedup for YOLO-series detectors while also improving accuracy.

## Key concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/0212 - Does YOLO Really Need to See Every Training Image in Every Epoch?]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Xingxing, Dong, Jiahua, Han, Junwei, Cheng, Gong

