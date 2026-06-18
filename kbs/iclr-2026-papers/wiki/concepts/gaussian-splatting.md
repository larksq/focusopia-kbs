---
sources: [summaries/0039 - Implicit 4D Gaussian Splatting for Fast Motion with Large Inter-Frame Displacements.md, summaries/0010 - Fracture-GS - Dynamic Fracture Simulation with Physics-Integrated Gaussian Splatting.md]
brief: Learnable Gaussian primitives for efficient high-quality rendering and reconstruction.
---

# Gaussian Splatting

Gaussian splatting is a learnable rendering and reconstruction approach that represents a scene as a set of Gaussian primitives rather than as only meshes or voxels. Each primitive can carry spatial, geometric, and visual attributes, and images are produced by projecting and compositing these Gaussians efficiently.

## Core idea

Instead of forcing a scene into a rigid surface or a discrete grid, Gaussian splatting uses many continuous blobs in 3D space. This makes it a strong fit for:

- high-quality view synthesis
- fast rendering
- differentiable optimization from image observations
- continuous scene representation for dynamic, deformable, or time-varying content

The representation is especially attractive because it can be optimized directly from images while still rendering efficiently.

## Why it is useful

Gaussian splatting balances several desirable properties:

- **visual fidelity** — smooth, realistic rendering with fine detail
- **efficiency** — faster than many traditional explicit reconstruction methods
- **flexibility** — can represent geometry, color, opacity, and sometimes motion or deformation
- **learnability** — supports gradient-based training from visual supervision

As a result, it has become a useful base representation for vision systems that need both reconstruction and rendering.

## Static and dynamic scene modeling

In its original form, Gaussian splatting is often discussed as a static 3D scene representation. However, later work has extended it to dynamic settings where scene content evolves over time.

### In Fracture-GS

The paper [[summaries/0010 - Fracture-GS - Dynamic Fracture Simulation with Physics-Integrated Gaussian Splatting]] extends Gaussian splatting into **fracture-aware dynamic simulation**.

Key adaptations include:

- learning Gaussian properties for surface particles during reconstruction
- using a fracture-aware 3D Gaussian continuum representation
- optimizing Gaussian attributes over time so fracture surfaces remain visually plausible
- supporting rendering without post-processing after physics simulation

In this setting, Gaussian splatting becomes part of a coupled **physics + visualization** pipeline rather than only a rendering technique.

### In SPIN-4DGS

The paper [[summaries/0039 - Implicit 4D Gaussian Splatting for Fast Motion with Large Inter-Frame Displacements]] extends Gaussian splatting to **4D reconstruction** under fast motion and large inter-frame displacements.

Its key insight is that standard 4D Gaussian splatting methods can fail when objects move too far between frames, because Gaussian attributes are hard to learn reliably and fast-moving content can disappear from the reconstruction. To address this, SPIN-4DGS learns Gaussian attributes from **explicitly collected spatiotemporal positions** instead of directly modeling temporal displacements.

The method uses:

- a **spatiotemporal position implicit network** to predict Gaussian attributes
- a **lightweight feed-forward model** rather than heavy explicit optimization across all time positions
- a **rasterization-based reconstruction loss** for training
- shared representations across Gaussians to improve spatiotemporal consistency

This makes Gaussian splatting more robust for **fast motion**, **large inter-frame displacements**, and sports scenes with challenging dynamics. The paper reports stronger PSNR and SSIM than prior methods, including a notable improvement over D3DGS on the Basketball scene.

## Key formulation patterns

Across these extensions, Gaussian splatting can evolve in different ways:

- **static splatting** for high-quality reconstruction and rendering
- **physics-integrated splatting** for deformable and fractured materials
- **4D splatting** for time-varying scenes and motion-aware reconstruction

A recurring theme is that the Gaussian primitive is flexible enough to serve as a shared visual substrate across geometry, appearance, and time.

## Related concepts

- [[concepts/physics-based-simulation]] — physical modeling of motion, force, and collisions
- [[concepts/dynamic-fracture]] — fracture and breakage over time under impact
- [[concepts/mpm]] — particle-based continuum simulation often used for solids
- [[concepts/dynamic-rendering]] — rendering scenes whose content changes over time
- [[concepts/4d-gaussian-splatting]] — Gaussian splatting extended to spatiotemporal reconstruction
- [[concepts/spatiotemporal-representation]] — representations that encode space and time jointly

## Concept summary

Gaussian splatting is a learnable primitive-based rendering framework that provides efficient, high-quality scene representation. Its flexibility makes it useful not only for static view synthesis but also for dynamic settings such as fracture simulation and 4D reconstruction under fast motion, where it can be combined with physics or implicit spatiotemporal modeling to improve robustness and visual fidelity.