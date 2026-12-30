export type LegalSection = {
  heading: string
  paragraphs?: string[]
  list?: string[]
  closing?: string[]
  showContactEmail?: boolean
}

export type LegalDocument = {
  eyebrow: string
  title: string
  intro: string
  sections: LegalSection[]
  footnote?: string
}

export const SUPPORT_EMAIL = 'support@sunhillservices.com'

export const legalPages: Record<string, LegalDocument> = {
  '/privacy-policy': {
    eyebrow: 'LEGAL',
    title: 'Privacy Policy',
    intro:
      'Sunhill Services respects the privacy of its customers and is committed to protecting personal information collected through our website and services.',
    sections: [
      {
        heading: 'Information We Collect',
        paragraphs: ['We may collect the following information:'],
        list: [
          'Name and email address.',
          'Account and subscription details.',
          'Payment transaction details and purchase history.',
          'Technical information such as IP address, browser type and device information when accessing our website.',
          'Information provided when contacting customer support.',
        ],
      },
      {
        heading: 'How We Use Information',
        paragraphs: ['Information collected may be used to:'],
        list: [
          'Process payments and activate VPN subscriptions.',
          'Create and manage customer accounts.',
          'Provide customer support and resolve technical issues.',
          'Communicate important service updates.',
          'Prevent fraudulent transactions and unauthorized access.',
          'Meet applicable legal and regulatory obligations.',
        ],
      },
      {
        heading: 'Payment Security',
        paragraphs: [
          "Payments are processed through third-party payment service providers. We do not intend to store customers' complete credit or debit card details on our servers. Payment information is handled in accordance with the relevant payment provider's security practices.",
        ],
      },
      {
        heading: 'Information Sharing',
        paragraphs: [
          "We do not sell customers' personal information. Information may be shared with trusted service providers, payment processors and other necessary partners solely for operating our business, processing transactions and providing services. Information may also be disclosed where required by law.",
        ],
      },
      {
        heading: 'Data Security',
        paragraphs: [
          'We take reasonable technical and organizational measures to protect personal information against unauthorized access, disclosure, alteration or misuse.',
        ],
      },
      {
        heading: 'Data Retention',
        paragraphs: [
          'Personal information is retained only for as long as necessary to provide our services, maintain business records, resolve disputes and comply with applicable legal requirements.',
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: [
          'Our website may use cookies and similar technologies to improve website functionality, understand website usage and enhance the customer experience.',
        ],
      },
      {
        heading: 'Customer Rights',
        paragraphs: [
          'Customers may contact us to request access to, correction of or deletion of their personal information, subject to applicable legal and regulatory requirements.',
        ],
      },
      {
        heading: 'Policy Updates',
        paragraphs: ['We may periodically update this Privacy Policy. Any changes will be published on this page.'],
      },
      {
        heading: 'Contact',
        paragraphs: ['For privacy-related questions or requests, please contact us through the contact details provided on our website.'],
        showContactEmail: true,
      },
    ],
  },

  '/refund-policy': {
    eyebrow: 'LEGAL',
    title: 'Refund Policy',
    intro:
      'At Sunhill Services, we aim to provide customers with reliable VPN subscription services and a satisfactory experience. This Refund Policy explains the conditions under which refunds may be requested.',
    sections: [
      {
        heading: 'Refund Eligibility',
        paragraphs: ['Customers may request a refund within **7 days of the original purchase** if:'],
        list: [
          'The purchased VPN service cannot be activated due to a technical issue on our end.',
          'The service experiences a persistent technical failure that prevents reasonable use and cannot be resolved by our support team.',
          'A duplicate payment has been processed for the same subscription.',
        ],
      },
      {
        heading: 'Non-Refundable Situations',
        paragraphs: ['Refunds may not be granted in the following circumstances:'],
        list: [
          'The customer changes their mind after successfully activating and using the service.',
          'The customer is unable to use the service due to device incompatibility or incorrect configuration, where reasonable support has been offered.',
          'The account has been suspended due to a violation of our Terms of Service.',
          'The refund request is submitted after the applicable 7-day refund period, except where required by law.',
        ],
      },
      {
        heading: 'How to Request a Refund',
        paragraphs: ['Customers wishing to request a refund should contact our support team and provide:'],
        list: ['Registered email address.', 'Order or transaction reference.', 'Date of purchase.', 'Reason for the refund request.'],
        closing: ['Our team may request additional information to investigate and resolve the issue.'],
      },
      {
        heading: 'Refund Processing',
        paragraphs: [
          "Approved refunds will generally be returned through the original payment method. Processing times may vary depending on the payment provider and the customer's financial institution.",
        ],
      },
      {
        heading: 'Subscription Cancellation',
        paragraphs: [
          'Customers may request cancellation of their subscription to prevent future charges, where applicable. Cancelling a subscription does not automatically qualify the customer for a refund of previous payments.',
        ],
      },
      {
        heading: 'Duplicate and Unauthorized Transactions',
        paragraphs: [
          'Customers who identify duplicate or unauthorized transactions should contact our support team promptly so that the matter can be investigated.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: ['For refund or cancellation enquiries, please contact our support team through the contact details provided on our website.'],
        showContactEmail: true,
      },
    ],
    footnote:
      'Sunhill Services reserves the right to review refund requests in accordance with this policy and applicable consumer protection laws.',
  },

  '/terms-of-service': {
    eyebrow: 'LEGAL',
    title: 'Terms of Service',
    intro: 'Welcome to Sunhill Services. By accessing our website or purchasing a subscription, you agree to the following Terms of Service.',
    sections: [
      {
        heading: 'Services',
        paragraphs: [
          'Sunhill Services provides digital VPN subscription services designed to help users improve their online privacy, secure their internet connections and access online content. All services are delivered electronically.',
        ],
      },
      {
        heading: 'Account and Subscription',
        paragraphs: [
          'Customers must provide accurate information when purchasing a subscription. Subscription access is provided for the duration of the plan purchased. Customers are responsible for maintaining the confidentiality of their account credentials and subscription details.',
        ],
      },
      {
        heading: 'Payments',
        paragraphs: [
          'All payments must be completed through the payment methods made available on our website. Prices are displayed before checkout. Any applicable taxes or additional charges will be disclosed during the purchase process.',
        ],
      },
      {
        heading: 'Acceptable Use',
        paragraphs: [
          'Customers agree not to use our services for illegal activities, fraud, unauthorized access, distribution of malicious software or any activity that violates applicable laws and regulations.',
        ],
      },
      {
        heading: 'Service Availability',
        paragraphs: [
          'We aim to provide reliable and uninterrupted VPN services. However, temporary interruptions may occur due to maintenance, technical issues or circumstances beyond our control.',
        ],
      },
      {
        heading: 'Cancellation and Refunds',
        paragraphs: [
          'Customers may request cancellation of their subscriptions by contacting our support team. Refund requests are handled in accordance with our published [Refund Policy](/refund-policy).',
        ],
      },
      {
        heading: 'Limitation of Liability',
        paragraphs: [
          'Sunhill Services shall not be responsible for indirect losses, damages or interruptions resulting from circumstances beyond our reasonable control. Our services are provided subject to applicable laws.',
        ],
      },
      {
        heading: 'Changes to Terms',
        paragraphs: ['We reserve the right to update these Terms of Service when necessary. Updated terms will be published on our website.'],
      },
      {
        heading: 'Contact',
        paragraphs: ['For questions regarding these Terms, please contact us through the contact details provided on our website.'],
        showContactEmail: true,
      },
    ],
    footnote: 'By purchasing or using our services, you acknowledge that you have read and agreed to these Terms of Service.',
  },
}
