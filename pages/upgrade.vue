<template>
  <div id="uk-buypage">
    <div id="uk-orangebg">
      <div class="uk-container">
        <h1 class="uk-heading-primary">
          Let's Start Protecting Personal Data!
        </h1>
        <p>
          Whether you are a business owner, leading your organization's privacy
          programme with a team<br>
          or a data protection service vendor, we have the right plan for you.
        </p>
        <div class="uk-grid">
          <div class="uk-width-1-3">
            <img src="~/assets/images/globe.png" alt="Img"/>
            <p>
              First, consider which country laws is your organization operating in
              and what nationalities are your customers? For example, do you deal
              with customers based in EU? If so, you will need the GDPR module.
            </p>
          </div>
          <div class="uk-width-2-3">
            <img src="~/assets/images/standards.png" alt="Img"/>
            <p>
              Next, find out which departments are collecting, using, storing or
              disposal personal data in your organization. On top of the DPO
              account, You will need an account for each key member in those
              departments. If you are an outsourced vendor for an organization,
              you may need to have a chat with your customers first.
            </p>
          </div>
        </div>
      </div>
    </div>
    <div class="uk-margin-medium uk-text-center">
      Choose Country: &nbsp;
      <button
        id="change-price-btn"
        class="uk-button uk-button-secondary buy-button"
        type="button"
        aria-expanded="false"
      >
        Choose Country
      </button>
      <div id="menu" uk-dropdown="pos: bottom-justify; mode: click">
        <ul class="uk-nav uk-dropdown-nav uk-text-center">
          <li>
            <a
              class="uk-dropdown-close"
              @click="changePrice('sg', 'Singapore 🇸🇬')"
            >
              Singapore 🇸🇬
            </a>
          </li>
          <li class="uk-nav-divider" />
          <li>
            <a
              class="uk-dropdown-close"
              @click="changePrice('ph', 'Philippines 🇵🇭')"
            >
              Philippines 🇵🇭
            </a>
          </li>
          <li class="uk-nav-divider" />
          <li>
            <a
              class="uk-dropdown-close"
              @click="changePrice('my', 'Malaysia 🇲🇾')"
            >
              Malaysia 🇲🇾
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div id="uk-fees" style="padding-top: 0px">
      <div class="uk-container uk-visible@l">
        <div class="uk-grid uk-grid-15 ">
        <div class="uk-width-auto uk-width-1-5@l uk-width-1-3@m uk-margin-medium-top">
          <h4 class="uk-heading-primary" style="padding: 20px 0px">
            ANNUAL FEES
          </h4>
          <h5 class="padding uk-heading-primary">
            SERVICE PLANS
          </h5>
          <ul class="uk-list">
            <li>
              <h6 class="uk-heading-primary">
                No of DPO Accounts
              </h6>
            </li>
            <li>
              <h6 class="uk-heading-primary">
                No of Department Accounts
              </h6>
            </li>
            <li>
              <h6 class="uk-heading-primary">
                Feature Set Type
              </h6>
              <span>( See comparison charts below for details.)</span>
            </li>
            <li>
              <h6 class="uk-heading-primary">
                Governance Module
              </h6>
              <span>(for managing multiple departments or entities)</span>
            </li>
            <li>
              <h6 class="uk-heading-primary">
                Privacy Frameworks.
              </h6>
              <span>
                (for Compliance Assessments, E-Learnings and Competency Tests)
              </span>
            </li>
            <li />
          </ul>
        </div>
        <div class="uk-width-1-5@l uk-width-1-3@m uk-margin-medium-top">
          <h4 class="uk-heading-primary" style="padding: 20px 0px">
            FREE
          </h4>
          <h5 class="padding uk-heading-primary">
            BASIC FREE
          </h5>
          <ul class="uk-list">
            <li>1</li>
            <li>0</li>
            <li class="uk-text-uppercase">
              Basic
            </li>
            <li>NO</li>
            <li>Singapore, Malaysia <br>OR Philippines</li>
            <li>
              <a
                href="https://dpoinbox.genexist.com/register/"
                class="uk-button uk-button-secondary buy-button"
              >
                Try Now
              </a>
            </li>
          </ul>
        </div>
        <div class="uk-width-1-5@l uk-width-1-3@m uk-margin-medium-top">
          <h4 class="uk-heading-primary">
            <span id="micro-price" class="cross" style="font-size: 14px" />
            <span id="micro-dis" />
            <br>
            <span style="font-size: 15px; color: #f7910a">Save 20%</span>
          </h4>
          <h5 class="uk-heading-primary">
            MICRO BUSINESS<small>(Local Edition)</small>
          </h5>
          <ul class="uk-list">
            <li>1</li>
            <li>0</li>
            <li>Standard</li>
            <li>NO</li>
            <li>Singapore, Malaysia <br>OR Philippines</li>
            <li>
              <a
                href="https://dpoinbox.genexist.com/register/?pk_vid=627e1548c2c1e07b156017613068a187"
                class="uk-button uk-button-secondary buy-button"
                style="padding: 0px 8px"
              >
                Create Account & Buy
              </a>
            </li>
          </ul>
        </div>
        <div class="uk-width-1-5@l uk-width-1-2@m uk-margin-medium-top">
          <h4 class="uk-heading-primary">
            <span id="small-price" class="cross" style="font-size: 14px" />
            <span id="small-dis" />
            <br>
            <span style="font-size: 15px; color: #f7910a">Save 25%</span>
          </h4>
          <h5 class="uk-heading-primary">
            SMALL BUSINESS<small>(Local Edition)</small>
          </h5>
          <ul class="uk-list">
            <li>1</li>
            <li>3</li>
            <li class="uk-text-uppercase">
              Advanced
            </li>
            <li>YES</li>
            <li>Singapore, Malaysia <br>OR Philippines</li>
            <li>
              <a
                href="https://dpoinbox.genexist.com/register/?pk_vid=627e1548c2c1e07b156017613068a187"
                class="uk-button uk-button-secondary buy-button"
                style="padding: 0px 8px"
              >
                Create Account & Buy
              </a>
            </li>
          </ul>
        </div>
        <div class="uk-width-1-5@l uk-width-1-2@m uk-margin-medium-top">
          <h4 class="uk-heading-primary">
            <span
              id="medium-price"
              class="cross"
              style="font-size: 14px"
            />
            <span id="medium-dis" />
            <br>
            <span style="font-size: 15px; color: #f7910a">
              Save 30%
            </span>
          </h4>
          <h5 class="uk-heading-primary uk-text-uppercase">
            Medium & Large Business <small>(ASEAN Edition + GDPR)</small>
          </h5>
          <ul class="uk-list">
            <li>1</li>
            <li>5</li>
            <li class="uk-text-uppercase">
              Advanced
            </li>
            <li>YES</li>
            <li>
              ASEAN <br>+ European Union (GDPR)
            </li>
            <li>
              <a
                href="/"
                class="uk-button uk-button-secondary buy-button uk-disabled"
                style="padding: 0px 40px"
              >
                Coming soon
              </a>
            </li>
          </ul>
        </div>
      </div>
      </div>
    </div>
    <div id="uk-fees" style="padding-top: 0px">
      <div class="uk-grid uk-grid-collapse uk-hidden@l uk-flex-center">
        <div
          class="uk-width-1-5@m uk-width-1-3@s uk-margin-medium-top"
          style=""
        >
          <h4 class="uk-heading-primary" style="padding: 20.4px 0px">
            ANNUAL FEES
          </h4>
          <h5 class="padding uk-heading-primary" style="height: 90px">
            SERVICE PLANS
          </h5>
          <ul class="uk-list">
            <li>
              <h6 class="uk-heading-primary">
                No of DPO Accounts
              </h6>
            </li>
            <li>
              <h6 class="uk-heading-primary">
                No of Department Accounts
              </h6>
            </li>
            <li>
              <h6 class="uk-heading-primary">
                Feature Set Type
              </h6>
              <span>( See comparison charts below for details.)</span>
            </li>
            <li>
              <h6 class="uk-heading-primary">
                Governance Module
              </h6>
              <span>(for managing multiple departments or entities)</span>
            </li>
            <li>
              <h6 class="uk-heading-primary">
                Privacy Frameworks.
              </h6>
              <span>
                (for Compliance Assessments, E-Learnings and Competency Tests)
              </span>
            </li>
            <li />
          </ul>
        </div>
        <div class="uk-width-1-6@m uk-width-1-3@s uk-margin-medium-top">
          <h4 class="uk-heading-primary" style="padding: 20.4px 0px">
            FREE
          </h4>
          <h5 class="padding uk-heading-primary" style="height: 90px">
            BASIC FREE
          </h5>
          <ul class="uk-list">
            <li>1</li>
            <li>0</li>
            <li class="uk-text-uppercase">
              Basic
            </li>
            <li>NO</li>
            <li>
              Singapore, Malaysia <br>OR Philippines
            </li>
            <li>
              <a
                href="https://dpoinbox.genexist.com/register/"
                class="uk-button uk-button-secondary buy-button"
                style="padding: 0px 42px; margin-top: 10px"
              >
                Try Now
              </a>
            </li>
          </ul>
        </div>
        <div
          class="uk-width-1-5@m uk-width-1-3@s uk-margin-medium-top"
          style=""
        >
          <h4 class="uk-heading-primary">
            <span
              id="micro-price-mob"
              class="cross"
              style="font-size: 14px"
            />
            <span id="micro-dis-mob" />
            <br>
            <span style="font-size: 15px; color: #f7910a">
              Save 20%
            </span>
          </h4>
          <h5 class="uk-heading-primary" style="height: 90px">
            MICRO BUSINESS<small>(Local Edition)</small>
          </h5>
          <ul class="uk-list">
            <li>1</li>
            <li>0</li>
            <li>Standard</li>
            <li>NO</li>
            <li>
              Singapore, Malaysia <br>OR Philippines
            </li>
            <li>
              <a
                href="https://dpoinbox.genexist.com/register/?pk_vid=627e1548c2c1e07b156017613068a187"
                class="uk-button uk-button-secondary buy-button"
                style="padding: 0px 5px; margin-top: 10px"
              >
                Create Account & Buy
              </a>
            </li>
          </ul>
        </div>
        <div class="uk-width-1-5@m uk-width-1-2@s uk-margin-medium-top">
          <h4 class="uk-heading-primary">
            <span
              id="small-price-mob"
              class="cross"
              style="font-size: 14px"
            />
            <span id="small-dis-mob" />
            <br>
            <span style="font-size: 15px; color: #f7910a">
              Save 25%
            </span>
          </h4>
          <h5 class="uk-heading-primary" style="height: 90px">
            SMALL BUSINESS<small>(Local Edition)</small>
          </h5>
          <ul class="uk-list">
            <li>1</li>
            <li>3</li>
            <li class="uk-text-uppercase">
              Advanced
            </li>
            <li>YES</li>
            <li>
              Singapore, Malaysia <br>OR Philippines
            </li>
            <li>
              <a
                href="https://dpoinbox.genexist.com/register/?pk_vid=627e1548c2c1e07b156017613068a187"
                class="uk-button uk-button-secondary buy-button"
                style="padding: 0px 5px; margin-top: 10px"
              >
                Create Account & Buy
              </a>
            </li>
          </ul>
        </div>
        <div class="uk-width-1-5@m uk-width-1-2@s uk-margin-medium-top">
          <h4 class="uk-heading-primary">
            <span
              id="medium-price-mob"
              class="cross"
              style="font-size: 14px"
            />
            <span id="medium-dis-mob" />
            <br>
            <span style="font-size: 15px; color: #f7910a">
              Save 30%
            </span>
          </h4>
          <h5
            class="uk-heading-primary uk-text-uppercase uk-visible@m"
            style="height: 90px"
          >
            Medium &amp; Large Business <small>(ASEAN Edition + GDPR)</small>
          </h5>
          <h5
            class="uk-heading-primary uk-text-uppercase uk-hidden@m"
            style="height: 90px"
          >
            Medium &amp; Large Business <small>(ASEAN Edition + GDPR)</small>
          </h5>
          <ul class="uk-list">
            <li>1</li>
            <li>5</li>
            <li class="uk-text-uppercase">
              Advanced
            </li>
            <li>YES</li>
            <li>
              ASEAN <br>+ European Union (GDPR)
            </li>
            <li>
              <a
                href="/"
                class="uk-button uk-button-secondary buy-button uk-disabled"
                style="padding: 0px 40px; margin-top: 10px"
              >
                Coming Soon
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div id="uk-all-tables">
      <div class="uk-container">
        <div class="uk-table1">
          <h1 class="uk-heading-primary">
            ORGANIZATIONAL GOVERNANCE
          </h1>
          <table class="uk-table-new">
            <tbody>
              <tr>
                <th>&nbsp;</th>
                <th class="curve">
                  feature set type
                </th>
                <th>&nbsp;</th>
                <th>&nbsp;</th>
              </tr>
              <tr>
                <td class="color1">
                  FUNCTION
                </td>
                <td class="color2">
                  BASIC
                </td>
                <td class="color3">
                  STANDARD
                </td>
                <td class="color4">
                  ADVANCED
                </td>
              </tr>
              <tr>
                <td class="uk-iconn">
                  Create Departments / Entities And Manage Usage Rights
                </td>
                <td>
                  NO
                </td>
                <td class="uk-greyl">
                  NO
                </td>
                <td class="uk-border">
                  YES
                </td>
              </tr>
              <tr>
                <td class="uk-iconn">
                  Manage Usage Rights
                </td>
                <td>
                  NO
                </td>
                <td class="uk-greyl">
                  NO
                </td>
                <td class="uk-border">
                  YES
                </td>
              </tr>
              <tr>
                <td class="uk-iconn">
                  Business Process Settings
                </td>
                <td>
                  General Processes
                </td>
                <td class="uk-greyl">
                  General Processes
                </td>
                <td class="uk-border">
                  All Processes - Create Unlimited New Processes
                </td>
              </tr>
              <tr>
                <td class="uk-iconn">
                  Data Mapping Setting
                </td>
                <td>
                  NO
                </td>
                <td class="uk-greyl">
                  YES
                </td>
                <td class="uk-border">
                  YES
                </td>
              </tr>
              <tr>
                <td class="uk-iconn">
                  Organizational Measures Settings
                </td>
                <td>YES</td>
                <td class="uk-greyl">
                  YES
                </td>
                <td class="uk-border">
                  YES
                </td>
              </tr>
              <tr>
                <td class="uk-iconn">
                  Assessment Administration
                </td>
                <td>YES</td>
                <td class="uk-greyl">
                  YES
                </td>
                <td class="uk-border">
                  YES
                </td>
              </tr>
              <tr>
                <td class="uk-iconn">
                  Inventory Administration
                </td>
                <td>YES</td>
                <td class="uk-greyl">
                  YES
                </td>
                <td class="uk-border">
                  YES
                </td>
              </tr>
              <tr>
                <td class="uk-iconn">
                  Intelligent Alerts
                </td>
                <td>YES</td>
                <td class="uk-greyl">
                  YES
                </td>
                <td class="uk-border">
                  YES
                </td>
              </tr>
              <tr class="borderbottom">
                <td class="uk-iconn">
                  Automated Tasks
                </td>
                <td>YES</td>
                <td class="uk-greyl">
                  YES
                </td>
                <td class="uk-border">
                  YES
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="uk-table1">
          <h1 class="uk-heading-primary">
            Identify The Risks
          </h1>
          <table class="uk-table-new">
            <tbody>
              <tr>
                <th>&nbsp;</th>
                <th class="curve">
                  feature set type
                </th>
                <th>&nbsp;</th>
                <th>&nbsp;</th>
              </tr>
              <tr>
                <td class="color1">FUNCTION</td>
                <td class="color2">BASIC</td>
                <td class="color3">STANDARD</td>
                <td class="color4">ADVANCED</td>
              </tr>
              <tr>
                <td class="uk-iconn">Compliance Assessment</td>
                <td>YES</td>
                <td>YES</td>
                <td class="uk-border">YES</td>
              </tr>
              <tr>
                <td class="uk-iconn">Compliance Dashboard</td>
                <td>YES</td>
                <td>YES</td>
                <td class="uk-border">YES</td>
              </tr>
              <tr>
                <td class="uk-iconn">Data Inventory</td>
                <td>LIMITED</td>
                <td>FULL</td>
                <td class="uk-border">FULL</td>
              </tr>
              <tr>
                <td class="uk-iconn">Data Mapping Processes</td>
                <td>5 PROCESSES</td>
                <td>5 PROCESSES</td>
                <td class="uk-border">UNLIMITED PROCESSES</td>
              </tr>
              <tr>
                <td class="uk-iconn">Data Mapping Analysis</td>
                <td>NO</td>
                <td>YES</td>
                <td class="uk-border">YES</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="uk-table1">
          <h1 class="uk-heading-primary">PROTECT AND MANAGE PRIVACY</h1>
          <table class="uk-table-new">
            <tbody>
              <tr>
                <th>&nbsp;</th>
                <th class="curve">feature set type</th>
                <th>&nbsp;</th>
                <th>&nbsp;</th>
              </tr>
              <tr>
                <td class="color1">FUNCTION</td>
                <td class="color2">basic</td>
                <td class="color3">STANDARD</td>
                <td class="color4">advanced</td>
              </tr>
              <tr>
                <td class="uk-iconn">
                  Action Plan Guide
                </td>
                <td>YES</td>
                <td>YES</td>
                <td class="uk-border">YES</td>
              </tr>
              <tr>
                <td class="uk-iconn">Data Protection Impact Assessment</td>
                <td>3 Entries</td>
                <td>Unlimited Entries</td>
                <td class="uk-border">Unlimited Entries</td>
              </tr>
              <tr>
                <td class="uk-iconn">Policies You Need</td>
                <td>YES</td>
                <td>YES</td>
                <td class="uk-border">YES</td>
              </tr>
              <tr class="borderbottom">
                <td class="uk-iconn">Risk Management</td>
                <td>Limited Entries</td>
                <td>Unlimited Entries</td>
                <td class="uk-border">Unlimited Entries</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="uk-table1">
          <h1 class="uk-heading-primary">SUSTAIN PRIVACY OPERATIONS</h1>
          <table class="uk-table-new">
            <tbody>
              <tr>
                <th>&nbsp;</th>
                <th class="curve">feature set type</th>
                <th>&nbsp;</th>
                <th>&nbsp;</th>
              </tr>
              <tr>
                <td class="color1">FUNCTION</td>
                <td class="color2">basic</td>
                <td class="color3">STANDARD</td>
                <td class="color4">advanced</td>
              </tr>
              <tr>
                <td class="uk-iconn">Audit / Records</td>
                <td>NO</td>
                <td>NO</td>
                <td class="uk-border">YES</td>
              </tr>
              <tr>
                <td class="uk-iconn">Compliance Tracking</td>
                <td>NO</td>
                <td>YES</td>
                <td class="uk-border">YES</td>
              </tr>
              <tr>
                <td class="uk-iconn">Training and Communication Tracking</td>
                <td>NO</td>
                <td>YES</td>
                <td class="uk-border">YES</td>
              </tr>
              <tr>
                <td class="uk-iconn">Competency Assessment</td>
                <td class="uk-text-uppercase">50 EMAILS</td>
                <td class="uk-text-uppercase">Unlimited</td>
                <td class="uk-border uk-text-uppercase">Unlimited</td>
              </tr>
              <tr class="borderbottom">
                <td class="uk-iconn">E-learning</td>
                <td class="uk-text-uppercase">50 EMAILS</td>
                <td class="uk-text-uppercase">Unlimited</td>
                <td class="uk-border uk-text-uppercase">Unlimited</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="uk-table1">
          <h1 class="uk-heading-primary">RESPOND TO INCIDENTS</h1>
          <table class="uk-table-new">
            <tbody>
              <tr>
                <th>&nbsp;</th>
                <th class="curve">feature set type</th>
                <th>&nbsp;</th>
                <th>&nbsp;</th>
              </tr>
              <tr>
                <td class="color1">FUNCTION</td>
                <td class="color2">basic</td>
                <td class="color3">STANDARD</td>
                <td class="color4">advanced</td>
              </tr>
              <tr>
                <td class="uk-iconn">Breach / Incident Management</td>
                <td class="uk-text-uppercase">5</td>
                <td class="uk-text-uppercase">Unlimited</td>
                <td class="uk-border uk-text-uppercase">Unlimited</td>
              </tr>
              <tr class="borderbottom">
                <td class="uk-iconn">Data Subject Request</td>
                <td class="uk-text-uppercase">5</td>
                <td class="uk-text-uppercase">Unlimited</td>
                <td class="uk-border uk-text-uppercase">Unlimited</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="uk-clearfix"></div>
    </div>
    <div class="uk-clearfix"></div>
  </div>
</template>

<script>
export default {}
</script>
<script>
  var plan;
  const prices = {
          'sg': {
              'micro-dis': 'S$1,680',
              'micro-price': 'S$2,100',
              'small-dis': 'S$4,500',
              'small-price': 'S$6,000',
              'medium-dis': 'S$11,340',
              'medium-price': 'S$16,200',

              'micro-dis-mob': 'S$1,680',
              'micro-price-mob': 'S$2,100',
              'small-dis-mob': 'S$4,500',
              'small-price-mob': 'S$6,000',
              'medium-dis-mob': 'S$11,340',
              'medium-price-mob': 'S$16,200',
          },
          'ph': {
              'micro-dis': 'US$1,280',
              'micro-price': 'US$1,600',
              'small-dis': 'US$3,450',
              'small-price': 'US$4,600',
              'medium-dis': 'US$8,400',
              'medium-price': 'US$12,000',

              'micro-dis-mob': 'US$1,280',
              'micro-price-mob': 'US$1,600',
              'small-dis-mob': 'US$3,450',
              'small-price-mob': 'US$4,600',
              'medium-dis-mob': 'US$8,400',
              'medium-price-mob': 'US$12,000',
          },

          'my': {
              'micro-dis': 'RM 5,280',
              'micro-price': 'RM 6,600',
              'small-dis': 'RM 14,175',
              'small-price': 'RM 18,900',
              'medium-dis': 'RM 34,580',
              'medium-price': 'RM 49,400',

              'micro-dis-mob': 'RM 5,280',
              'micro-price-mob': 'RM 6,600',
              'small-dis-mob': 'RM 14,175',
              'small-price-mob': 'RM 18,900',
              'medium-dis-mob': 'RM 34,580',
              'medium-price-mob': 'RM 49,400',
          }
      }
  export default {
    methods : {
      changePrice (country, sign) {
          for (var plan in prices[country]) {
              var obj = document.getElementById(plan);
              console.log(obj);
              if (obj) {
                  obj.innerText = prices[country][plan]
                  document.getElementById('change-price-btn').innerText = sign
              }else{
                alert(plan);
              }
          }
      },
      geoip (data) {
        if (data.country_code == 'SG') {
        changePrice('sg', 'Singapore 🇸🇬')
        return
          }
        if (data.country_code == 'PH') {
        changePrice('ph', 'Philippines 🇵🇭')
        return
          }
        if (data.country_code == 'MY') {
        changePrice('my', 'Malaysia 🇲🇾')
        return
          }
        changePrice('sg', 'Singapore 🇸🇬')
        return
      }
    }
  };
</script>
