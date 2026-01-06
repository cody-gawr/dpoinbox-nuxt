<template>
  <div id="main-site">
    <header id="main-header" class="site-header">
      <div class="uk-container">
        <nav
          class="uk-navbar-container uk-navbar-transparent uk-navbar"
          uk-navbar=""
        >
          <nuxt-link to="/" class="uk-navbar-brand">
            <img
              src="~assets/images/logo.png"
              alt="Logo"
            >
          </nuxt-link>
          <div class="uk-navbar-right">
            <div class="uk-desk uk-visible@l">
              <ul class="uk-navbar-nav">
                <li class="uk-active ad_navtext_toggle">
                  <a href="/">Home</a>
                </li>
                <li class="uk-parent ad_navtext_toggle">
                  <a href="/features/">Features</a>
                </li>
                <li class="uk-parent ad_navtext_toggle">
                  <a href="/getting-started-videos/">Getting Started</a>
                </li>
                <!--
                <li class="uk-parent ad_navtext_toggle">
                  <a href="/academy/">Academy</a>
                </li>-->
                <li class="uk-parent ad_navtext_toggle">
                  <a href="/upgrade/">Upgrade</a>
                </li>
                <li class="uk-parent ad_navtext_toggle">
                  <a
                    class="outline-button uk-button uk-button-default"
                    data-toggle="collapse"
                    href="https://dpoinbox.genexist.com/"
                    aria-expanded="false"
                    aria-controls="nav-collapse1"
                  >Log In</a>
                </li>
                <li class="uk-parent ad_navtext_toggle">
                  <a
                    class="uk-button uk-button-default"
                    data-toggle="collapse"
                    href="https://dpoinbox.genexist.com/register/"
                    aria-expanded="false"
                    aria-controls="nav-collapse1"
                  >Register</a>
                </li>
              </ul>
            </div>
            <div class="uk-mobi uk-hidden@l">
              <button
                class="uk-button uk-button-default uk-margin-small-right"
                type="button"
                @click="show = !show"
              >
                <vk-icon icon="menu" />
              </button>
            </div>
          </div>
        </nav>
        <vk-offcanvas-content>
          <vk-offcanvas id="offcanvas-usage" :show.sync="show">
            <vk-offcanvas-close @click="show = false" />
            <ul class="uk-navbar-nav">
              <li class="uk-active ad_navtext_toggle">
                <a href="/">Home</a>
              </li>
              <li class="uk-parent ad_navtext_toggle">
                <a href="/features">Features</a>
              </li>
              <li class="uk-parent ad_navtext_toggle">
                <a href="/getting-started-videos/">Getting Started</a>
              </li>
              <!--
              <li class="uk-parent ad_navtext_toggle">
                <a href="/academy/">Academy</a>
              </li>-->
              <li class="uk-parent ad_navtext_toggle">
                <a href="/upgrade/">Upgrade</a>
              </li>
              <li class="uk-parent ad_navtext_toggle">
                <a
                  class="uk-button uk-button-default"
                  data-toggle="collapse"
                  href="https://dpoinbox.genexist.com/register/"
                  aria-expanded="false"
                  aria-controls="nav-collapse1"
                >
                  Register
                </a>
              </li>
            </ul>
          </vk-offcanvas>
        </vk-offcanvas-content>
      </div>
    </header>

    <Nuxt />
    <footer id="site-footer" class="site-footer">
      <div class="uk-blocks">
        <div class="uk-container">
          <div class="uk-block1">
            <ul class="uk-logos">
              <li>
                <a
                  href="https://www.straitsinteractive.com"
                  target="_blank"
                >
                  <img
                    src="~/assets/images/flogo1.png"
                    alt="Logo"
                  >
                </a>
              </li>
              <li>
                <a
                  href="https://www.dpexnetwork.org/"
                  target="_blank"
                >
                  <img
                    src="~/assets/images/flogo.png"
                    alt="Logo"
                  >
                </a>
              </li>
              <div class="uk-clearfix" />
            </ul>
            <div class="uk-clearfix" />
            <ul class="uk-socialicons">
              <li>
                <a
                  href="https://www.facebook.com/StraitsInteractive/"
                  class="uk-icon-button uk-margin-small-right"
                >
                  <vk-icon icon="facebook" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/straits-interactive"
                  class="uk-icon-button uk-margin-small-right"
                >
                  <vk-icon icon="linkedin" />
                </a>
              </li>
              <div class="uk-clearfix" />
            </ul>
            <div class="uk-clearfix" />
          </div>
          <div class="uk-block2">
            <h1 class="uk-heading-primary">
              Navigation
            </h1>
            <ul class="uk-list">
              <li><a href="/">Home</a></li>
              <li><a href="/features/">Features</a></li>
              <li><a href="/upgrade/">Upgrade</a></li>
              <!--
              <li><a href="/academy/">Academy</a></li>-->
              <li><a href="/about-us/">About Us</a></li>
              <li><a href="http://bit.ly/dporeseller">Become A Reseller</a></li>
            </ul>
          </div>
          <div class="uk-block3">
            <h1 class="uk-heading-primary">
              Quick Links
            </h1>
            <ul class="uk-list">
              <li>
                <a href="/getting-started-videos/">Getting Started Videos</a>
              </li>
              <li><a href="/contact-us/">Contact Us</a></li>
              <li><a href="/terms-of-use/">Terms of Use</a></li>
              <li><a href="/about/privacy-notice/">Privacy Notice</a></li>
              <li><a href="/about/faq/">FAQ</a></li>
            </ul>
          </div>
        </div>
        <div class="uk-clearfix" />
      </div>
      <div class="uk-clearfix" />
      <div class="site-info">
        <div class="uk-container">
          <p>
            DPOinBOX | Copyright © 2019
            <a
              href="https://www.straitsinteractive.com/"
              target="_blank"
            >
              Straits Interactive Pte Ltd
            </a>
          </p>
        </div>
      </div>
      <div class="uk-clearfix" />
    </footer>
  </div>
</template>

<script>
export default {
  data () {
    return {
      show: false
    }
  }
}
</script>

<style>
</style>
