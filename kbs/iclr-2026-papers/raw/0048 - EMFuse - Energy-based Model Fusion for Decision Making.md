# EMFuse: Energy-based Model Fusion for Decision Making

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: EMFuse: Energy-based Model Fusion for Decision Making
- OpenReview: https://openreview.net/forum?id=6wDp8XRmNI
- PDF URL: https://openreview.net/pdf/2d1bae055f1c4fe088d5bb5b7271a99eaae0c63f.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0048__6wDp8XRmNI__emfuse-energy-based-model-fusion-for-decision-making.pdf
- Local PDF status: existing (495336 bytes)
- Venue: ICLR 2026 Poster
- Primary area: reinforcement learning
- Authors: Kejie He, Yi-Chen Li, Yang Yu
- Keywords: Model Fusion, Energy-Based Model, Decision Making

## TLDR
No TLDR provided.

## Abstract
Model fusion has emerged as a promising research direction, offering a resource-efficient paradigm that leverages existing pre-trained models to circumvent the need for training from scratch. In this work, we investigate the fusion of models specifically adapted for decision-making tasks. This challenge divides into two distinct, yet related subproblems: the direct fusion of models that act as policy and the fusion of dynamics models that subsequently induce a policy. We suggest that these seemingly divergent subproblems can be unified through the lens of energy-based models (EBMs), which parameterizes a conditional distribution via an energy function where lower energy implies higher probability. Our framework, \textbf{EMFuse}, provides this convergence by leveraging the concept of energy as a common currency for fusion. For direct fusion of policies, such as those in language models, the output distribution is commonly softmax (Boltzmann), which essentially defines the negative logarithmic probability as an energy function. For dynamics models, existing works often train a set of models on the same dataset to obtain robust uncertainty estimation; such an ensemble approach leads to an exponential explosion in computational complexity when it comes to dynamics fusion across multiple sets of models. To overcome this, we introduce the Any-step Dynamics Energy-based Transition Model (ADETM), a novel architecture that performs efficient single-model-per-dataset uncertainty estimation with its energy-based backbone, thereby avoiding this computational explosion. Our EMFuse framework surpasses other baselines by 0.34\% to 6.63\% on single/cross domain discrete decision-making benchmarks, and achieved an extra 2.3 to 7.4 normalized points on average in D4RL MuJoCo continuous-control scenarios. Our code is available at https://github.com/LAMDA-RL/EMFuse.
