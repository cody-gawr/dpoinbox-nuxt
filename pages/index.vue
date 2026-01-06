<template>
  <div>
    <div id="site-content">
      <div class="uk-container">
        <div class="uk-grid">
          <div class="uk-width-1-2">
            <h1 class="uk-heading-primary">
              Data Protection At Your Service
            </h1>
            <p>
              Create your privacy management program in a few simple steps and
              let our smart inbox guide you with our innovative
              data-protection-as-a-service (DPaaS). Be operationally compliant
              and demonstrate accountability in a matter of weeks.
            </p>
            <ul class="uk-list uk-margin-large-bottom">
              <li>
                <a
                  class="button1 uk-button uk-button-secondary"
                  href="https://dpoinbox.genexist.com/register/"
                >Get A Free Account</a>
              </li>
              <li>
                <a
                  class="button2 uk-button uk-button-secondary"
                  href="/features"
                >Learn More</a>
              </li>
            </ul>
          </div>
          <div class="uk-width-1-2">
            <img src="~assets/images/slider-right.png" alt="Slider">
          </div>
        </div>
      </div>
    </div>
    <hr class="uk-margin-remove-bottom uk-margin-large-top">
    <div id="uk-our-customers" style="background: #f0f5f8">
      <h1 class="uk-heading-primary uk-margin-remove">
        Join Our Free Workshop! Learn how DPOinBOX helps you to
      </h1>
      <ul class="uk-list uk-text-center uk-text-lead uk-margin-medium">
        <li>Perform a baseline assessment quickly.</li>
        <li>Address compliance risks with an action plan.</li>
        <li>Improve your organisation's operational readiness level.</li>
      </ul>
      <div class="uk-text-center">
        <a
          class="uk-button uk-button-secondary uk-button-large buy-button"
          href="https://www.dpexnetwork.org/events/"
          style="border-radius: 25px; font-weight: bold"
        >Register Here - Singapore</a>
      </div>
    </div>
    <hr class="uk-margin-remove">
    <div id="uk-we-help">
      <div class="uk-container">
        <h2 class="uk-heading-primary">
          We Help Data Protection Officers Do Their Job. Easily.
        </h2>
        <h3 class="uk-heading-primary">
          Learn why DPOinBOX differentiates itself from traditional privacy
          management tools
        </h3>
        <carousel
          :autoplay="true"
          :per-page="1"
        >
          <slide>
            <img src="~/assets/images/computer-3.png">
          </slide>
          <slide>
            <img src="~/assets/images/computer-2.png">
          </slide>
        </carousel>
        <div class="uk-grid">
          <div class="uk-width-1-3">
            <img src="~/assets/images/home-icon1.png" alt="Icon">
            <h6 class="uk-heading-primary">
              Know what's going on, anywhere
            </h6>
            <p>
              We approach privacy from a governance perspective. Know what's
              going on across your organization, departments even across
              borders.
            </p>
          </div>
          <div class="uk-width-1-3">
            <img src="~/assets/images/home-icon2.png" alt="Icon">
            <h6 class="uk-heading-primary">
              Built for DPOs from real-world engagements.
            </h6>
            <p>
              Our platform is built from hundreds of client engagements so that
              you have a privacy framework that is compatible across any
              jurisdiction or standards
            </p>
          </div>
          <div class="uk-width-1-3">
            <img src="~/assets/images/home-icon3.png" alt="Icon">
            <h6 class="uk-heading-primary">
              Intelligent alerts from real-time analysis
            </h6>
            <p>
              Let our data story-telling technology and intelligent inbox
              analyze your entries and make recommendation to help you achieve
              operational compliance.
            </p>
          </div>
        </div>
      </div>
    </div>
    <div id="uk-video">
      <div class="uk-container">
        <div class="uk-grid">
          <div class="uk-width-1-2">
            <video loop muted controls playsinline uk-video="autoplay: inview">
              <source src="~/assets/images/Introduction-DPOinBOX-final.mp4" type="video/mp4">
            </video>
          </div>
          <div class="uk-width-1-2">
            <h1 class="uk-heading-primary">
              Powering Privacy Compliance for Customers Worldwide
            </h1>
            <p>With privacy breaches in the public eye and more privacy laws and standards being implemented including Europe's General Data Protection Regulation (GDPR), appointing a Data Protection Officer (DPO) is crucial. Equip your DPO with DPOinBOX, an easy-to-use platform which provides all the tools and modules needed to operationalise, step-by-step, a privacy framework. It even demonstrates compliance with privacy laws and standards across multiple jurisdictions. </p>
            <a class="uk-button uk-button-default" href="/getting-started-videos/">Watch More Videos</a>
          </div>
        </div>
      </div>
    </div>

    <div id="uk-time-saving">
      <div class="uk-container">
        <h1 class="uk-heading-primary">
          Time-saving Features for DPOs
        </h1>
        <div class="tab" role="tabpanel">
          <div class="tab-content tabs">
            <div class="uk-container uk-container-center">
              <ul class="uk-tab uk-flex-center" data-uk-tab="connect: #slide">
                <li><a href="">Identify</a></li>
                <li><a href="">Manage</a></li>
                <li><a href="">Sustain</a></li>
                <li><a href="">Respond</a></li>
                <li><a href="">Track</a></li>
              </ul>
              <ul id="slide" class="uk-switcher uk-margin">
                <li id="autoplayer">
                  <div id="Section1" role="tabpanel" class="tab-pane fade active show">
                    <h3 class="uk-heading-primary">
                      Identify
                    </h3>
                    <p>
                      Identify the various types of risks that can lead to a
                      privacy or data breach. Comply with the requirements
                      of the relevant data protection or privacy laws.
                    </p>
                    <div class="uk-position-relative uk-visible-toggle uk-dark" style="box-shadow: 0 20px 47px rgba(0, 0, 0, 0.48); " tabindex="-1" uk-slideshow="animation: fade; autoplay: true; min-height: 690; autoplay-interval: 3000">
                      <ul class="uk-slideshow-items">
                        <li style="top: -30px;">
                          <img src="~/assets/images/identify-compliance-dashboard.png">
                        </li>
                        <li style="top: -30px;">
                          <img src="~/assets/images/identify-inventory-report.png">
                        </li>
                        <li style="top: -30px;">
                          <img src="~/assets/images/identify-processes-report.png">
                        </li>
                      </ul>
                      <ul class="uk-slideshow-nav uk-dotnav uk-flex-center uk-margin" />

                      <a class="uk-position-center-left uk-position-small uk-hidden-hover" href="#" uk-slidenav-previous uk-slideshow-item="previous" />
                      <a class="uk-position-center-right uk-position-small uk-hidden-hover" href="#" uk-slidenav-next uk-slideshow-item="next" />
                    </div>
                    <div id="video">
                      <a class="uk-button uk-button-default uk-margin-medium-top" href="/features">Learn More</a>
                    </div>
                  </div>
                </li>
                <li>
                  <div id="Section2" role="tabpanel" class="tab-pane fade">
                    <h3 class="uk-heading-primary">
                      Manage
                    </h3>
                    <p>
                      Address identiﬁed gaps and risks. Manage and
                      implement your personal data protection or privacy
                      management program.
                    </p>
                    <div class="uk-position-relative uk-visible-toggle uk-dark" style="box-shadow: 0 20px 47px rgba(0, 0, 0, 0.48); " tabindex="-1" uk-slideshow="animation: fade; autoplay: true; min-height: 690; autoplay-interval: 3000">
                      <ul class="uk-slideshow-items">
                        <li style="top: -30px;">
                          <img src="~/assets/images/manage-ops-dashboard.png">
                        </li>
                        <li style="top: -30px;">
                          <img src="~/assets/images/manage-policies-you-need.png">
                        </li>
                        <li style="top: -30px;">
                          <img src="~/assets/images/manage-risk-summary.png">
                        </li>
                      </ul>
                      <ul class="uk-slideshow-nav uk-dotnav uk-flex-center uk-margin" />
                      <a class="uk-position-center-left uk-position-small uk-hidden-hover" href="#" uk-slidenav-previous uk-slideshow-item="previous" />
                      <a class="uk-position-center-right uk-position-small uk-hidden-hover" href="#" uk-slidenav-next uk-slideshow-item="next" />
                    </div>
                    <div id="video">
                      <a class="uk-button uk-button-default uk-margin-medium-top" href="/features">Learn More</a>
                    </div>
                  </div>
                </li>
                <li>
                  <div id="Section3" role="tabpanel" class="tab-pane fade">
                    <h3 class="uk-heading-primary">
                      Sustain
                    </h3>
                    <p>
                      Address identiﬁed gaps and risks. Manage and
                      implement your personal data protection or privacy
                      management program.
                    </p>
                    <div class="uk-position-relative uk-visible-toggle uk-dark" style="box-shadow: 0 20px 47px rgba(0, 0, 0, 0.48); " tabindex="-1" uk-slideshow="animation: fade; autoplay: true; min-height: 690; autoplay-interval: 3000">
                      <ul class="uk-slideshow-items">
                        <li style="top: -30px;">
                          <img src="~/assets/images/sustain-audit.png">
                        </li>
                        <li style="top: -30px;">
                          <img src="~/assets/images/sustain-elearning.png">
                        </li>
                      </ul>
                      <ul class="uk-slideshow-nav uk-dotnav uk-flex-center uk-margin" />
                      <a class="uk-position-center-left uk-position-small uk-hidden-hover" href="#" uk-slidenav-previous uk-slideshow-item="previous" />
                      <a class="uk-position-center-right uk-position-small uk-hidden-hover" href="#" uk-slidenav-next uk-slideshow-item="next" />
                    </div>
                    <div id="video">
                      <a class="uk-button uk-button-default uk-margin-medium-top" href="/features">Learn More</a>
                    </div>
                  </div>
                </li>
                <li>
                  <div id="Section4" role="tabpanel" class="tab-pane fade">
                    <h3 class="uk-heading-primary">
                      Respond
                    </h3>
                    <p>
                      Document and manage incidents such as breaches and complaints. Handle data subject requests (assess or correction) that are required under data protection laws.
                    </p>
                    <div class="uk-position-relative uk-visible-toggle uk-dark" tabindex="-1" style="box-shadow: 0 20px 47px rgba(0, 0, 0, 0.48); " uk-slideshow="animation: fade; autoplay: true; min-height: 690; autoplay-interval: 3000">
                      <ul class="uk-slideshow-items">
                        <li style="top: -30px;">
                          <img src="~/assets/images/respond-breach.png">
                        </li>
                        <li style="top: -30px;">
                          <img src="~/assets/images/respond-subject-request.png">
                        </li>
                      </ul>
                      <ul class="uk-slideshow-nav uk-dotnav uk-flex-center uk-margin" />
                      <a class="uk-position-center-left uk-position-small uk-hidden-hover" href="#" uk-slidenav-previous uk-slideshow-item="previous" />
                      <a class="uk-position-center-right uk-position-small uk-hidden-hover" href="#" uk-slidenav-next uk-slideshow-item="next" />
                    </div>
                    <div id="video">
                      <a class="uk-button uk-button-default uk-margin-medium-top" href="/features">Learn More</a>
                    </div>
                  </div>
                </li>
                <li>
                  <div id="Section5" role="tabpanel" class="tab-pane fade">
                    <h3 class="uk-heading-primary">
                      Track
                    </h3>
                    <p>
                      An intelligent system analyzes operational readiness throughout the organisation regularly and highlights risks through an easy-to-view dashboard so that you can take appropriate actions quickly.
                    </p>
                    <div class="uk-position-relative uk-visible-toggle uk-dark" style="box-shadow: 0 20px 47px rgba(0, 0, 0, 0.48); " tabindex="-1" uk-slideshow="animation: fade; autoplay: true; min-height: 690; autoplay-interval: 3000">
                      <ul class="uk-slideshow-items">
                        <li style="top: -30px;">
                          <img src="~/assets/images/track-dashboard-1.png">
                        </li>
                      </ul>
                      <ul class="uk-slideshow-nav uk-dotnav uk-flex-center uk-margin" />
                      <a class="uk-position-center-left uk-position-small uk-hidden-hover" href="#" uk-slidenav-previous uk-slideshow-item="previous" />
                      <a class="uk-position-center-right uk-position-small uk-hidden-hover" href="#" uk-slidenav-next uk-slideshow-item="next" />
                    </div>

                    <div id="video">
                      <a class="uk-button uk-button-default uk-margin-medium-top" href="/features">Learn More</a>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div id="uk-plans">
      <div class="uk-container ">
        <h1 class="uk-heading-primary">
          See Plans and Pricing
        </h1>
        <div class="uk-column-1-2@m uk-column-1-4@l">
          <div class="uk-plan">
            <h3 class="uk-heading-primary">
              BASIC
            </h3>
            <h4 class="uk-heading-primary">
              FREE <small> <br>1 DPO Account</small> <small> <br>1 Country Framework</small>
            </h4>
            <div class="uk-whitebg uk-inline">
              <ul class="uk-list">
                <li>Perform in-depth compliance assessments. View intelligent insights into your data inventory and business processes. Conduct data protection impact assessment. </li>
                <li>Put action plan together to address gaps. </li>
                <li>Conduct audit and elearning for staff.</li>
                <li>Handle breaches and data subject requests.</li>
              </ul>
              <div class="uk-position-left-center" style="bottom: 20px; left: 28px;">
                <a class="uk-button uk-button-secondary buy-button uk-margin-large-top" href="https://dpoinbox.genexist.com/register/">Try Now</a>
              </div>
            </div>
          </div>
          <div class="uk-plan">
            <h3 class="uk-heading-primary">
              MICRO BUSINESS
            </h3>
            <h4 class="uk-heading-primary">
              <small> 1 DPO Account</small><small> <br>1 Country Framework</small>
            </h4>
            <div class="uk-whitebg uk-inline">
              <ul class="uk-list">
                <li>Perform in-depth compliance assessments. View intelligent insights into your data inventory and business processes. Conduct data protection impact assessments. </li>
                <li>Put action plan together to address gaps. Manage and treat risks. Generate relevant policies </li>
                <li>Conduct audit and elearning for staff. </li>
                <li>Handle breaches and data subject requests. </li>
              </ul>
              <div class="uk-position-left-center" style="bottom: 20px; left: 28px;">
                <a class="uk-button uk-button-secondary buy-button uk-margin-large-top" href="/upgrade/">View Price</a>
              </div>
            </div>
          </div>
          <div class="uk-plan">
            <h3 class="uk-heading-primary">
              SMALL BUSINESS
            </h3>
            <h4 class="uk-heading-primary">
              <small>1 DPO Account </small><small> <br>1 Country Framework</small><small> <br> 3 Department Accounts</small>
            </h4>
            <div class="uk-whitebg uk-inline">
              <ul class="uk-list">
                <li>Perform in-depth compliance assessments. View intelligent insights into your data inventory and business processes. Conduct data protection impact assessments. </li>
                <li>Put action plan together to address gaps. Manage and treat risks. Generate relevant policies </li>
                <li>Conduct audit and elearning for staff. </li>
                <li>Handle breaches and data subject requests. </li>
                <li>Jurisdiction: Singapore, Malaysia OR Philippines.</li>
              </ul>
              <div class="uk-position-left-center" style="bottom: 20px; left: 28px;">
                <a class="uk-button uk-button-secondary buy-button uk-margin-large-top" href="/upgrade/">View Price</a>
              </div>
            </div>
          </div>
          <div class="uk-plan">
            <h3 class="uk-heading-primary uk-text-uppercase">
              Medium & Large Business
            </h3>
            <h4 class="uk-heading-primary">
              <small> 1 DPO Account </small><small> <br>5 Department Account</small><small> <br> 2 Regional Framework</small>
            </h4>
            <div class="uk-whitebg uk-inline">
              <p>Features of Small Business Plan, plus powerful collaborative features that helps you to</p>
              <ul class="uk-list">
                <li>Set up proper privacy governance structure</li>
                <li>Track compliance across multiple lines of businesses or entities</li>
                <li>Assess a variety of industry business personal data handling processes</li>
                <li>Assign action plan in bulk quickly across organization</li>
                <li>Take advantage of risk heat map to prioritize resources</li>
                <li>Jurisdiction: Singapore, Malaysia, Philippines and European Union (GDPR)</li>
              </ul>
              <div class="uk-position-left-center" style="bottom: 20px; left: 28px;">
                <a class="uk-button uk-button-secondary buy-button uk-margin-large-top" href="/upgrade/">View Price</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div id="uk-contact-form">
      <div class="uk-container">
        <h1 class="uk-heading-primary">
          Our Consultants Can Help
        </h1>
        <p>To schedule a product demo with one of our product consultants. Please fill in your contact details.</p>
        <contact-us-form />
      </div>
    </div>
  </div>
</template>

<script src="~/assets/js/uikit.min.js"></script>
<script>

import ContactUsForm from '../components/ContactUsForm.vue'

export default {
  components: { ContactUsForm },
};
</script>

<style>
</style>
