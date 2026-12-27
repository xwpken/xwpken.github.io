# Chapter 3 Element Analysis for Nonlinear Elastic Systems

> Last updated: 08 Sep 2026 

## 3.2 Stress and Strain Measures in Large Deformation

### 3.2.1 Deformation gradient

The description of the mapping from initial to current configuration is given by 

$$
\boldsymbol{x} = \phi(\boldsymbol{X},t) = \boldsymbol{X} + \boldsymbol{u}(\boldsymbol{X},t)
$$

where $\boldsymbol{X}$ and $\boldsymbol{x}$ are the position vectors in the reference and current configurations, respectively. The mapping $\phi$ is assumed to be smooth and invertible, and $\boldsymbol{u}$ is the displacement vector. The relationship between differential elements $\rm d\boldsymbol{X}$ and $\rm d\boldsymbol{x}$ is given by:

$$
\rm d\boldsymbol{x} = \frac{\partial \boldsymbol{x}}{\partial \boldsymbol{X}} \rm d\boldsymbol{X} = \boldsymbol{F} \rm d\boldsymbol{X}
$$

where $\boldsymbol{F} = \boldsymbol{I} + \nabla \boldsymbol{u}$ is the **deformation gradient** and is expressed as $F_{ij} = \partial x_i / \partial X_j$. The term $\nabla \boldsymbol{u}$ is the **displacement gradient**. The determinant of the deformation gradient, denoted as $J = \det(\boldsymbol{F})$, represents the local volume change during deformation and should satisfy $\text{det}(\boldsymbol{F}) > 0$ to make a valid mapping. 

### 3.2.2 Lagrangian and Eulerian Strains

#### **Lagrangian Strain**

This strain measure is defined in the reference configuration. Consider the change in the squares of the lengths of different material line elements $\rm d\boldsymbol{X}$ and $\rm d\boldsymbol{x}$:

$$
\Vert \rm d\boldsymbol{x} \Vert^2 - \Vert \rm d\boldsymbol{X} \Vert^2 = (\rm d\boldsymbol{x})^\top (\rm d\boldsymbol{x}) - (\rm d\boldsymbol{X})^\top (\rm d\boldsymbol{X}) = \rm d\boldsymbol{X}^\top (\boldsymbol{F}^\top \boldsymbol{F} - \boldsymbol{I}) \rm d\boldsymbol{X}
$$

where $\boldsymbol{F}^\top \boldsymbol{F}-\boldsymbol{I}$ measures the change in squared lengths of line elements and $\boldsymbol{F}^\top \boldsymbol{F}$ is the **right Cauchy-Green deformation tensor**:

$$
\boldsymbol{C} = \boldsymbol{F}^\top \boldsymbol{F}
$$

and the **Green-Lagrange strain tensor** is defined as:

$$
\boldsymbol{E} = \frac{1}{2} (\boldsymbol{C} - \boldsymbol{I}) = \frac{1}{2} (\boldsymbol{F}^\top \boldsymbol{F} - \boldsymbol{I})
$$

where the factor of $1/2$ is introduced to make the strain measure consistent with the linearized strain measure for small deformations. The Green-Lagrange strain tensor can also be expressed in terms of the displacement gradient as:

$$
\boldsymbol{E} = \frac{1}{2} (\nabla \boldsymbol{u} + \nabla \boldsymbol{u}^\top + \nabla \boldsymbol{u}^\top \nabla \boldsymbol{u})
$$

which indicates that if the displacement gradient is small, the Green-Lagrange strain reduces to the infinitesimal strain tensor.

> It should be noted that the infinitesimal strain tensor cannot be an exact measure of deformation because it does not remain zero in rigid body motions. 

#### Eulerian Strain

The change in the squares of the lengths of different material line elements can also be expressed in terms of the deformed differential line element $\rm d\boldsymbol{x}$:

$$
\Vert \rm d\boldsymbol{x} \Vert^2 - \Vert \rm d\boldsymbol{X} \Vert^2 = (\rm d\boldsymbol{x})^\top (\rm d\boldsymbol{x}) - (\rm d\boldsymbol{X})^\top (\rm d\boldsymbol{X}) = \rm d\boldsymbol{x}^\top (\boldsymbol{I} - \boldsymbol{F}^{-\top} \boldsymbol{F}^{-1}) \rm d\boldsymbol{x}
$$

where the **left Cauchy-Green deformation tensor** is defined as:

$$
\boldsymbol{b} = \boldsymbol{F}^{-\top} \boldsymbol{F}^{-1}
$$

and the Eulerian strain tensor can be defined as:

$$
\boldsymbol{e} = \frac{1}{2} (\boldsymbol{I} - \boldsymbol{b}) = \frac{1}{2} (\boldsymbol{I} - \boldsymbol{F}^{-\top} \boldsymbol{F}^{-1})
$$

Similarly, $\boldsymbol{e}$ can also be expressed in terms of the displacement gradient as:

$$
\boldsymbol{e} = \frac{1}{2} (\nabla_x \boldsymbol{u} + \nabla_x \boldsymbol{u}^\top - \nabla_x \boldsymbol{u}^\top \nabla_x \boldsymbol{u})
$$

where $\nabla_x$ is the gradient operator at the current configuration. The Eulerian strain tensor also reduces to the infinitesimal strain tensor for small deformations.

### 3.2.3 Polar Decomposition

If the deformation gradient $\boldsymbol{F}$ is nonsingular, it can be decomposed into a unique orthogonal rotation tensor $\boldsymbol{R}$ and unique positive definite symmetric stretch tensors $\boldsymbol{U}$ and $\boldsymbol{V}$ such that

$$
\boldsymbol{F} = \boldsymbol{Q} \boldsymbol{U} = \boldsymbol{V} \boldsymbol{Q}
$$

which means the deformation can be separated into a scaling part and a rotation part. 

> The right stretch tensor $\boldsymbol{U}$ and the left stretch tensor $\boldsymbol{V}$ have the same eigenvalues (principal stretches) but different eigenvectors (principal directions). 

The relationship between $\boldsymbol{U}$ and $\boldsymbol{C}$ can be expressed as:

$$
\boldsymbol{U}^2 = \boldsymbol{C}, \quad \boldsymbol{U} = \sqrt{\boldsymbol{C}}
$$

> $\boldsymbol{C}=\boldsymbol{F}^\top \boldsymbol{F}=\boldsymbol{U}^\top \boldsymbol{R}^\top \boldsymbol{R} \boldsymbol{U} = \boldsymbol{U}^2$

so $U$ has the same eigenvectors as $C$ and its eigenvalues are the square roots of the eigenvalues of $C$. If $\lambda_i^2$ and $\boldsymbol{E}_i$ are the eigenvalues and eigenvectors of $\boldsymbol{C}$, then $\boldsymbol{C}$ can be expressed as

$$
\boldsymbol{C} = \sum_{i=1}^{3} \lambda_i^2 \boldsymbol{E}_i \otimes \boldsymbol{E}_i
$$

or equivalent matrix form

$$
\boldsymbol{C} = \boldsymbol{\Phi}\boldsymbol{\Lambda}\boldsymbol{\Phi}^\top
$$

where $\boldsymbol{\Phi} = [\boldsymbol{E}_1, \boldsymbol{E}_2, \boldsymbol{E}_3]$ is the matrix of eigenvectors and $\boldsymbol{\Lambda} = \text{diag}(\lambda_1^2, \lambda_2^2, \lambda_3^2)$ is the diagonal matrix of eigenvalues. Then the right stretch tensor $\boldsymbol{U}$ can be expressed as

$$
\boldsymbol{U} = \sqrt{\boldsymbol{C}} = \boldsymbol{\Phi}\sqrt{\boldsymbol{\Lambda}}\boldsymbol{\Phi}^\top
$$

where $\sqrt{\boldsymbol{\Lambda}} = \text{diag}(\lambda_1, \lambda_2, \lambda_3)$. 

### 3.2.4 Deformation of Surface and Volume

#### Volume Changes

The infinitesimal volume element in the reference and current configurations can be expressed as

$$
dV_0 = d\boldsymbol{X}^1 \cdot (d\boldsymbol{X}^2 \times d\boldsymbol{X}^3), \quad dV_x = d\boldsymbol{x}^1 \cdot (d\boldsymbol{x}^2 \times d\boldsymbol{x}^3)
$$

and the relationship between the two volume elements is given by

$$
dV_x = J dV_0
$$

where $J = \det(\boldsymbol{F})$ is the determinant of the deformation gradient. Thus, the volumetric strain can be defined as

$$
\frac{dV_x - dV_0}{dV_0} = J - 1
$$

which indicates that $J$ must be **positive** to ensure that the volume element does not collapse.

With the above relationship, the integral of a function $f$ over the deformed configuration can be transformed to the undeformed configuration as

$$
\iiint_{\Omega_x} f \, d\Omega = \iiint_{\Omega_0} f J \, d\Omega
$$

where $J$ contains all the effects of changing geometry. 

#### Area Changes

<figure class="note-figure" style="text-align: center;">
  <img src="pic/3.5.png" alt="Differential surfaces in the undeformed and deformed configurations" style="width: 60%;">
  <figcaption>Differential surfaces in the undeformed and deformed configurations</figcaption>
</figure>

The infinitesimal area element in the reference and current configurations can be expressed as

$$
\boldsymbol{N} dS_0 = d\boldsymbol{X}^1 \times d\boldsymbol{X}^2, \quad \boldsymbol{n} dS_x = d\boldsymbol{x}^1 \times d\boldsymbol{x}^2
$$

where $\boldsymbol{N}$ and $\boldsymbol{n}$ are the unit normal vectors in the reference and current configurations, respectively. The relationship between the two area elements is given by

$$
\boldsymbol{n} dS_x = J \boldsymbol{F}^{-\top} \boldsymbol{N} dS_0
$$

where $\boldsymbol{n}$ can be expressed as

$$
\boldsymbol{n} = \frac{\boldsymbol{F}^{-\top}(\boldsymbol{x})\boldsymbol{N}(\boldsymbol{X})}{\Vert \boldsymbol{F}^{-\top}(\boldsymbol{x})\boldsymbol{N}(\boldsymbol{X}) \Vert}
$$

where $\Vert\boldsymbol{a}\Vert=(\boldsymbol{a} \cdot \boldsymbol{a})^{1/2}$ denotes the Euclidean norm of the vector $\boldsymbol{a}$. Thus, we have

$$
dS_x = J \Vert \boldsymbol{F}^{-\top}(\boldsymbol{x})\boldsymbol{N}(\boldsymbol{X}) \Vert dS_0
$$

which indicates the deformed surface $dS_x$ depends on both $J$ and the unit normal vector in the reference configuration.

### 3.2.5 Cauchy and Piola-Kirchhoff Stresses

The stress vector in the **current deformed configuration** can be written as

$$
\boldsymbol{t} = \lim_{\Delta S_x \to 0} \frac{\Delta \boldsymbol{f}}{\Delta S_x} = \boldsymbol{\sigma} \cdot \boldsymbol{n}
$$

where $\boldsymbol{\sigma}$ is the **Cauchy stress tensor**, also called the **true stress**.

A different stress vector can be defined using the same force $\Delta \boldsymbol{f}$ but with respect to the **reference configuration**:

$$
\boldsymbol{T} = \lim_{\Delta S_X \to 0} \frac{\Delta \boldsymbol{f}}{\Delta S_X} = \boldsymbol{P}^\top\boldsymbol{N}
$$

where $\boldsymbol{P}$ is the **first Piola-Kirchhoff stress tensor**, also called the **nominal stress**. The first PK stress is **not symmetric**. Therefore, we have

$$
d\boldsymbol{f} = \boldsymbol{\sigma}\boldsymbol{n} dS_x = \boldsymbol{P}^\top \boldsymbol{N} dS_0
$$

With the relationship between the differential areas in the current and reference configurations, we have

$$
\boldsymbol{P} = J\boldsymbol{F}^{-1}\boldsymbol{\sigma}
$$

By multiplying both sides by $\boldsymbol{F}^{-1}$, we can define the **second Piola-Kirchhoff stress** as 

$$
\boldsymbol{S} = \boldsymbol{P}\boldsymbol{F}^{-\top} = J\boldsymbol{F}^{-1}\boldsymbol{\sigma}\boldsymbol{F}^{-\top}
$$

also

$$
\boldsymbol{\sigma} = \frac{1}{J}\boldsymbol{F}\boldsymbol{S}\boldsymbol{F}^\top
$$

Another stress measure is the **Kirchhoff stress** defined as

$$
\boldsymbol{\tau} = J\boldsymbol{\sigma} = \boldsymbol{F}\boldsymbol{S}\boldsymbol{F}^\top
$$

With the above stress measures, we can define the internal virtual work as:

$$
\iiint_{\Omega_x} \boldsymbol{\sigma} : \bar{\boldsymbol{\varepsilon}} \, d\Omega = \iiint_{\Omega_0} \boldsymbol{\tau} : \bar{\boldsymbol{\varepsilon}} \, d\Omega
$$
