import Vue from 'vue'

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

      var changePrice = (country, sign) => {
          for (plan in prices[country]) {
              obj = document.getElementById(plan)
              if (obj) {
                  obj.innerText = prices[country][plan]
                  document.getElementById('change-price-btn').innerText = sign
              }
          }
      }
      var geoip = (data) => {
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

new Vue({
  el: '#app',
  methods: {
    geoip(data) {
        geoip(data)
    },
    changePrice(country, sign) {
        changePrice(country, sign)
    }
  }
})

$(function() {
  foo();
})