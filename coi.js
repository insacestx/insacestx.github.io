<!DOCTYPE html>
<html lang="en">
<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title data-en="Certificate of Insurance Request | ACES Insurance Services"
        data-es="Solicitud de Certificado de Seguro | ACES Insurance Services">
  Certificate of Insurance Request | ACES Insurance Services
</title>

<link rel="stylesheet" href="style.css">
<script src="global.js" defer></script>
<script src="coi.js?v=20261215-1" defer></script>
        
</head>
<body>

<header id="aces-header"></header>

<section class="small-hero coi-hero fade-in">
  <div class="small-hero-content">
    <h1 data-en="Fast, Reliable Certificates of Insurance."
        data-es="Certificados de Seguro Rápidos y Confiables.">
      Fast, Reliable Certificates of Insurance.
    </h1>
    <p data-en="Independent. Bilingual. Local. Serving Texans with accurate COIs and responsive support when you need it most."
       data-es="Independientes. Bilingües. Locales. Sirviendo a los tejanos con COIs precisos y apoyo ágil cuando más lo necesita.">
      Independent. Bilingual. Local. Serving Texans with accurate COIs and responsive support when you need it most.
    </p>
  </div>
</section>
<section class="app-section coi-section fade-in">

  <!-- STEP INDICATOR -->
  <div class="wizard-steps coi-wizard-steps">
    <div class="wizard-step active" data-step="1">
      <span class="wizard-step-icon">🏢</span>
      <span data-en="Business Info" data-es="Información del Negocio">Business Info</span>
    </div>
    <div class="wizard-step" data-step="2">
      <span class="wizard-step-icon">📄</span>
      <span data-en="Certificate Holder" data-es="Titular del Certificado">Certificate Holder</span>
    </div>
    <div class="wizard-step" data-step="3">
      <span class="wizard-step-icon">📎</span>
      <span data-en="Upload Documents" data-es="Cargar Documentos">Upload Documents</span>
    </div>
    <div class="wizard-step" data-step="4">
      <span class="wizard-step-icon">✔️</span>
      <span data-en="Submit" data-es="Enviar">Submit</span>
    </div>
  </div>

  <form id="coiForm"
      action="https://formsubmit.co/coi@insaces.com"
      method="POST"
      enctype="multipart/form-data"
      class="app-form coi-app-form">

  <!-- DIRECT TO OFFICE (NO ROUND ROBIN) -->
  <input type="hidden" name="_to" value="coi@insaces.com">
    <input type="hidden" name="_subject" value="New COI Request - ACES Insurance Services">
    <input type="hidden" name="_template" value="table">
    <input type="text" name="_honey" style="display:none">

    <!-- Submit behavior hardening -->
    <input type="hidden" name="_captcha" value="false">
<input type="hidden" name="_next" value="https://insaces.com/thank-you.html">
          
    <!-- Texting request value that will be sent -->
    <input type="hidden" name="Texting Request" id="texting_request_field" value="No">

    <!-- STEP 1: BUSINESS INFO -->
    <div class="form-step active" data-step="1">

      <h2 data-en="Business Information" data-es="Información del Negocio">
        Business Information
      </h2>

      <div class="form-grid">

        <div class="form-field">
          <label data-en="Business Name" data-es="Nombre del Negocio">Business Name</label>
          <input type="text" name="business_name" required>
        </div>

        <div class="form-field">
          <label data-en="Contact Name" data-es="Nombre del Contacto">Contact Name</label>
          <input type="text" name="contact_name" required>
        </div>

        <div class="form-field">
          <label data-en="Email" data-es="Correo Electrónico">Email</label>
          <input type="email" name="email" required>
        </div>

        <div class="form-field">
          <label data-en="Phone Number" data-es="Número de Teléfono">Phone Number</label>
          <input type="tel" name="phone" required>
        </div>

      </div>

      <div class="wizard-nav">
        <button type="button" class="btn-primary next-step"
                data-next="2"
                data-en="Next: Certificate Holder"
                data-es="Siguiente: Titular del Certificado">
          Next: Certificate Holder
        </button>
      </div>

    </div>

    <!-- STEP 2: CERTIFICATE HOLDER -->
    <div class="form-step" data-step="2">

      <h2 data-en="Certificate Holder Information" data-es="Información del Titular del Certificado">
        Certificate Holder Information
      </h2>

      <div class="form-grid">

        <div class="form-field">
          <label data-en="Holder Name" data-es="Nombre del Titular">Holder Name</label>
          <input type="text" name="holder_name" required>
        </div>

        <div class="form-field">
          <label data-en="Address" data-es="Dirección">Address</label>
          <input type="text" name="holder_address" required>
        </div>

        <div class="form-field">
          <label data-en="City" data-es="Ciudad">City</label>
          <input type="text" name="holder_city" required>
        </div>

        <div class="form-field">
          <label data-en="State" data-es="Estado">State</label>
          <input type="text" name="holder_state" required>
        </div>

        <div class="form-field">
          <label data-en="ZIP Code" data-es="Código Postal">ZIP Code</label>
          <input type="text" name="holder_zip" required>
        </div>

        <div class="form-field">
          <label data-en="Special Requirements (Optional)"
                 data-es="Requisitos Especiales (Opcional)">
            Special Requirements (Optional)
          </label>
          <textarea name="requirements" rows="3"></textarea>
        </div>

      </div>

      <div class="wizard-nav">
        <button type="button" class="btn-secondary prev-step"
                data-prev="1"
                data-en="Back"
                data-es="Atrás">
          Back
        </button>
        <button type="button" class="btn-primary next-step"
                data-next="3"
                data-en="Next: Upload Documents"
                data-es="Siguiente: Cargar Documentos">
          Next: Upload Documents
        </button>
      </div>

    </div>

    <!-- STEP 3: UPLOAD DOCUMENTS -->
    <div class="form-step" data-step="3">

      <h2 data-en="Upload Documents (Optional)" data-es="Cargar Documentos (Opcional)">
        Upload Documents (Optional)
      </h2>

      <p data-en="You may upload contracts, requirements, or sample COIs."
         data-es="Puede cargar contratos, requisitos o COIs de ejemplo.">
        You may upload contracts, requirements, or sample COIs.
      </p>

      <div class="form-field">
        <input type="file" name="documents" multiple>
      </div>

      <div class="wizard-nav">
        <button type="button" class="btn-secondary prev-step"
                data-prev="2"
                data-en="Back"
                data-es="Atrás">
          Back
        </button>
        <button type="button" class="btn-primary next-step"
                data-next="4"
                data-en="Next: Submit"
                data-es="Siguiente: Enviar">
          Next: Submit
        </button>
      </div>

    </div>

    <!-- STEP 4: SUBMIT -->
    <div class="form-step" data-step="4">

      <h2 data-en="Submit Request" data-es="Enviar Solicitud">
        Submit Request
      </h2>

      <div class="form-field checkbox-field">
        <label>
          <input type="checkbox" name="consent" required>
          <span data-en="I confirm the information provided is accurate."
                data-es="Confirmo que la información proporcionada es correcta.">
            I confirm the information provided is accurate.
          </span>
        </label>
      </div>

      <!-- NEW: Texting request option -->
      <div class="form-field checkbox-field">
        <label>
          <input type="checkbox" id="texting_opt_in">
          <span data-en="I want text message updates about this COI request."
                data-es="Quiero recibir actualizaciones por mensaje de texto sobre esta solicitud de COI.">
            I want text message updates about this COI request.
          </span>
        </label>
      </div>

      <div class="wizard-nav">
        <button type="button" class="btn-secondary prev-step"
                data-prev="3"
                data-en="Back"
                data-es="Atrás">
          Back
        </button>
        <button type="submit" class="btn-primary"
                data-en="Submit Request"
                data-es="Enviar Solicitud">
          Submit Request
        </button>
      </div>

    </div>

  </form>

</section>

<footer id="aces-footer"></footer>

</body>
</html>
