---
doc_type: short
full_text: sources/0014 - Characterizing and Optimizing the Spatial Kernel of Multi Resolution Hash Encodings.md
---

# Characterizing and Optimizing the Spatial Kernel of Multi Resolution Hash Encodings

## Source
- **Paper title:** Characterizing and Optimizing the Spatial Kernel of Multi Resolution Hash Encodings
- **OpenReview:** https://openreview.net/forum?id=q05hC1Pzkr
- **PDF:** https://openreview.net/pdf/f62817e0e74a1bccd35eee9b9d5c5fc720fef354.pdf
- **Venue:** ICLR 2026 Poster
- **Authors:** Tianxiang Dai, Jonathan Fan

## Summary
This paper gives a physical-systems view of [[concepts/multi-resolution-hash-encoding]] by analyzing its **Point Spread Function (PSF)**. The authors use this lens to explain how the encoding behaves spatially, why its effective resolution is not controlled by the finest level alone, and how hash collisions and coordinate alignment affect fidelity.

The main result is that the idealized spatial bandwidth of Multi-Resolution Hash Encoding (MHE) is governed by the **average resolution** across levels, not the maximum resolution. In practice, the empirical resolution is even broader than this idealized prediction because of optimization dynamics during training. The paper also identifies **grid-induced anisotropy** as an inherent property of standard MHE and shows that limited hash capacity introduces collision noise that reduces signal quality.

## Key contributions
- Introduces a **PSF-based analytical framework** for understanding MHE as a spatial operator.
- Derives a **closed-form approximation** for the collision-free PSF.
- Shows the PSF has an inherent **anisotropic** structure tied to the grid.
- Finds a **logarithmic spatial profile** for the idealized kernel.
- Establishes that **FWHM** is determined by the average resolution, `N_avg`, rather than `N_max`.
- Explains why the learned kernel broadens beyond the idealized prediction during optimization.
- Analyzes how finite hash tables create **collision-induced speckle noise** and degrade **SNR**.
- Proposes **Rotated MHE (R-MHE)** to reduce anisotropy without increasing parameter count or losing efficiency.

## Main findings
### 1) Resolution is governed by the average level, not the finest level
A common intuition is that the finest resolution in a multi-scale hash encoding should determine the model’s spatial sharpness. This paper argues otherwise: the effective bandwidth, measured by **FWHM**, is set by the **average resolution** across levels. That means the global spread of the encoding matters more than the best grid scale alone.

### 2) Optimization broadens the empirical kernel
Even the idealized PSF is only part of the story. The learned representation becomes broader in practice, implying that training dynamics make the realized spatial kernel less sharp than the analytic collision-free prediction.

### 3) Hash collisions act like noise
With finite hash capacity, distinct coordinates can collide in the same buckets. The paper shows that this produces speckle-like corruption and lowers **signal-to-noise ratio**, creating a tradeoff between compact parameterization and spatial fidelity.

### 4) Standard MHE is anisotropic
Because the encoding is aligned with a grid, its response is direction-dependent. The paper characterizes this anisotropy as an intrinsic limitation of the baseline formulation.

## Proposed method: Rotated MHE
To address anisotropy, the authors propose **Rotated MHE (R-MHE)**. The idea is simple: apply a different rotation to the input coordinates at each resolution level. This preserves the core efficiency of MHE while reducing directional bias.

### Why it matters
- Improves spatial isotropy
- Keeps the parameter count unchanged
- Retains the efficiency advantages of hash encodings
- Makes the encoding better suited for diverse [[concepts/neural-fields]] applications

## Conceptual importance
This work reframes MHE from a heuristic engineering trick into an object that can be analyzed with physical intuition, especially through the lens of kernel response and bandwidth. That perspective is useful for understanding and tuning encodings used in [[concepts/instant-ngp]], [[concepts/nerf]], and related implicit representation systems.

## Keywords
multi-resolution hash encoding, implicit neural representations, neural fields, point spread function, spatial kernel analysis, anisotropy, resolution limit, FWHM, hash collisions, signal-to-noise ratio, NeRF

## Takeaway
The paper shows that the spatial behavior of MHE is governed by its averaged multiscale structure, not just its finest grid, and introduces a lightweight rotation-based fix for anisotropy.

## Related Concepts
- [[concepts/implicit-neural-representations]]
- [[concepts/spatial-kernel-analysis]]
- [[concepts/interpretability]]
- [[concepts/physics-based-simulation]]
- [[concepts/model-decomposition]]
- [[concepts/accuracy-cost-tradeoffs]]
- [[concepts/stochastic-optimization]]
