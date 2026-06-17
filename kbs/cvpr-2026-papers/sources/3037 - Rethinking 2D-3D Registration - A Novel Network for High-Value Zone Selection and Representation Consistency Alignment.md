---
doc_type: source
venue: CVPR 2026
paper_index: 3037
---

# 3037. Rethinking 2D-3D Registration: A Novel Network for High-Value Zone Selection and Representation Consistency Alignment

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cheng_Rethinking_2D-3D_Registration_A_Novel_Network_for_High-Value_Zone_Selection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cheng_Rethinking_2D-3D_Registration_A_Novel_Network_for_High-Value_Zone_Selection_CVPR_2026_paper.pdf
- Authors: Cheng, Zhixin, Liao, Bohao, Deng, Jiacheng, Yin, Xiaotian, Li, Xinjun, Chen, Yujia, Yin, Baoqun, Zhang, Tianzhu
- Local PDF: not downloaded

## Linked summary

- [[summaries/3037 - Rethinking 2D-3D Registration - A Novel Network for High-Value Zone Selection and Representation Consistency Alignment]]

## Concepts

- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Abstract

Both detection-then-match and detection-free methods have been extensively studied for
image-to-point cloud registration, yet they still face significant challenges. The
detection-then-match approach emphasizes high-quality correspondences but is limited by the
availability of repeatable keypoints, making it susceptible to errors from incorrect matches. In
contrast, detection-free methods aim for dense correspondences using a coarse-to-fine strategy to
mitigate matching errors. However, non-overlapping regions and low-quality matches still introduce
inaccuracies, and the differences between image texture and point cloud structure cause inconsistent
region representations, increasing the likelihood of incorrect matches.To address these challenges,
we propose two innovative modules: the High-Value Zone Reinforced Selection Module (HZRS) and the
Zone Representation Consistency Alignment Module (ZRCA). HZRS employs reinforcement learning to
resolve the non-differentiable issue of selecting high-value matching regions, while ZRCA improves
region alignment through three stages: understand, coordinate, and accelerate.Extensive experiments
and ablation studies on RGB-D Scenes v2 and 7-Scenes demonstrate the superiority of our network,
establishing it as the state-of-the-art for image-to-point cloud registration.

