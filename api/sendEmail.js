const sgMail = require('@sendgrid/mail')

export default async function (req, res, next) {
  // req is the Node.js http request object
  let text = ''
  /*
  let text = 'Full name: ' + req.body.full_name + '<br>'
  text += 'Email: ' + req.body.email + '<br>'
  text += 'Organization: ' + req.body.organization + '<br>'
  text += 'Country: ' + req.body.country + '<br>'
  text += 'Phone: ' + req.body.phone + '<br>'
  text += 'Message: ' + req.body.message + '<br>' */

  sgMail.setApiKey(process.env.NUXT_ENV_SENDGRID_KEY)

  console.log('sending')
  try {
    await sgMail.send({
      to: 'support@dpoinbox.genexist.com',
      from: 'support@app.genexist.com', // Use the email address or domain you verified above
      subject: 'New contact',
      text,
      html: '<strong>' + text.replace(/\\n/g, '<br>\n') + '</strong>'
    })
  } catch (e) {
    console.log('Error sending email: ', e)
  }
  res.end()
}
