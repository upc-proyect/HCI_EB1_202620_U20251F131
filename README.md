# Conecta Empleo — Prototipo UX/UI (UPC)

**Curso:** 1ASI0784 — HCI for UX Design  
**Evaluación:** Examen Final (EB1) — Ciclo 2026-20  
**Estudiante:** York Edwin Llamo Taipe (`U20251F131`)  

---

## Descripción del Proyecto

**Conecta Empleo** es una plataforma web responsiva centrada en el usuario que conecta a micro y pequeñas empresas (**Mypes**) con postulantes locales de forma ágil, transparente y accesible.

### Principios de Diseño UX/HCI Aplicados
1. **Arquitectura de Información y Jerarquía Visual:** Flujo claro en 3 pasos (*Explorar vacantes → Revisar detalles transparentes → Postular en 1 clic y hacer seguimiento*).
2. **Transparencia y Confianza:** Todas las ofertas muestran remuneración explícita en soles (`S/`), distrito, modalidad, horario y sello de empresa verificada.
3. **Accesibilidad Web (WCAG 2.1 AA):**
   - Contraste cromático verificado ($\ge 4.5:1$).
   - Navegación completa por teclado (`Tab`, `Enter`, `Escape`) con indicadores `:focus-visible`.
   - Botón de **Texto Ampliado (`A+`)** en la barra superior para mejorar la legibilidad.
   - Etiquetas semánticas HTML5 y atributos ARIA (`aria-live`, `aria-expanded`, `aria-modal`, `role="tablist"`).
4. **Doble Rol Interactivo (Postulante / Empleador Mype):** Permite probar tanto la experiencia de búsqueda/postulación como la publicación de nuevas vacantes y envío de retroalimentación al candidato.

---

## Estructura del Repositorio

```text
HCI_EB1_202620_U20251F131/
├── index.html   # Estructura semántica HTML5 y componentes accesibles
├── styles.css   # Sistema de diseño responsivo (Mobile-First, CSS Grid/Flexbox)
├── app.js       # Lógica interactiva, filtros multicriterio, doble rol y persistencia local
└── README.md    # Documentación del proyecto
```

---

## Enlaces de Entrega

- **Repositorio GitHub:** [https://github.com/upc-proyect/HCI_EB1_202620_U20251F131](https://github.com/upc-proyect/HCI_EB1_202620_U20251F131)
- **Despliegue GitHub Pages:** [https://upc-proyect.github.io/HCI_EB1_202620_U20251F131/](https://upc-proyect.github.io/HCI_EB1_202620_U20251F131/)
