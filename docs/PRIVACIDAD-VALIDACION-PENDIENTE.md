# Validación del aviso de privacidad

La ruta `/privacidad` y el consentimiento obligatorio del formulario son un borrador funcional. La revisión del código confirma que el formulario pide nombre, correo y mensaje, usa un honeypot y, cuando está configurado, envía el JSON solo a un endpoint HTTPS de Formspree con formato `https://formspree.io/f/<id>`. Un endpoint ausente o con otro origen/ruta se rechaza antes de enviar datos. El formulario permanece deshabilitado salvo que `VITE_CONTACT_FORM_PRIVACY_APPROVED=true`; ese indicador solo debe activarse después de confirmar los datos siguientes y no sustituye la revisión. El sitio usa fuentes del sistema y no solicita fuentes a terceros.

Antes de publicar el aviso como política definitiva, BizShore debe confirmar:

- razón social y datos de identificación/domicilio que deben figurar como responsable;
- procedimiento y canal para consultas y reclamos de titulares;
- periodo de conservación por tipo de consulta y criterio de eliminación;
- región, retención, subencargados y condiciones contractuales del formulario Formspree activo;
- cómo se conservará evidencia de la autorización y cómo se atenderá su revocación;
- si existen cookies, formularios o integraciones adicionales en la configuración efectiva del sitio.

No incluir datos de cuenta, llaves ni tokens en el sitio o en este documento. Esta lista requiere validación empresarial/jurídica; la compilación local no demuestra conformidad legal ni la configuración efectiva del proveedor.
