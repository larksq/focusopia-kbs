# SCRAPL: Scattering Transform with Random Paths for Machine Learning

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: SCRAPL: Scattering Transform with Random Paths for Machine Learning
- OpenReview: https://openreview.net/forum?id=RuYwbd5xYa
- PDF URL: https://openreview.net/pdf/dbe1a05f9f7fe3f178dc4b7f721bb6a1365dc0f5.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0026__RuYwbd5xYa__scrapl-scattering-transform-with-random-paths-for-machine-learning.pdf
- Local PDF status: existing (1571676 bytes)
- Venue: ICLR 2026 Poster
- Primary area: learning on time series and dynamical systems
- Authors: Christopher Mitcheltree, Vincent Lostanlen, Emmanouil Benetos, Mathieu Lagrange
- Keywords: scattering transform, wavelets, stochastic optimization, ddsp, perceptual quality assessment

## TLDR
A stochastic optimization scheme for efficient perceptual quality assessment of deep inverse problems, implemented for differentiable joint time–frequency scattering, with applications to unsupervised sound matching of the Roland TR-808 drum machine.

## Abstract
The Euclidean distance between wavelet scattering transform coefficients (known as paths) provides informative gradients for perceptual quality assessment of deep inverse problems in computer vision, speech, and audio processing. However, these transforms are computationally expensive when employed as differentiable loss functions for stochastic gradient descent due to their numerous paths, which significantly limits their use in neural network training. Against this problem, we propose "Scattering transform with Random Paths for machine Learning" (SCRAPL): a stochastic optimization scheme for efficient evaluation of multivariable scattering transforms. We implement SCRAPL for the joint time–frequency scattering transform (JTFS) which demodulates spectrotemporal patterns at multiple scales and rates, allowing a fine characterization of intermittent auditory textures. We apply SCRAPL to differentiable digital signal processing (DDSP), specifically, unsupervised sound matching of a granular synthesizer and the Roland TR-808 drum machine. We also propose an initialization heuristic based on importance sampling, which adapts SCRAPL to the perceptual content of the dataset, improving neural network convergence and evaluation performance. We make our code and audio samples available and provide SCRAPL as a Python package.
