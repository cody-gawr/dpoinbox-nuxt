<template>
  <div class="uk-container uk-margin-large-bottom">
    <div class="uk-vertical-align">
      <div class="uk-vertical-align-middle">
        <div id="uk-contact-form">
          <div class="uk-container">
            <h1 class="uk-heading-primary">
              Contact Us
            </h1>
            <contact-us-form />
          </div>
        </div>
        <hr class="uk-margin-large-bottom">
        <address>
          Straits Interactive Pte Ltd <br>
          43D Beach Road <br>
          Singapore 189681 <br>
          Tel: <a href="tel:+6568158010"> +65 6815 8010 </a><br>
          Fax: <a href="tel:+6567174885"> +65 6717 4885 </a><br>
          <a href="mailto:support@dpoinbox.genexist.com"> Email Us</a>
        </address>
      </div>
    </div>
  </div>
</template>

<script>
import ContactUsForm from '../components/ContactUsForm.vue'

export default {
  components: { ContactUsForm }
}
</script>
