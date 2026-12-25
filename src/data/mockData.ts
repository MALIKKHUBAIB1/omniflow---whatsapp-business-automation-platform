import {
  Workspace,
  Contact,
  Conversation,
  Message,
  Agent,
  QuickReply,
  Campaign,
  WhatsAppTemplate,
  FlowNode,
  FlowConnection,
  Product,
  AIAgentConfig,
  Integration,
  BusinessTenant,
  SystemServiceHealth,
  AuditLog
} from '../types';

const smartwatchImg = 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&q=80&auto=format&fit=crop';
const earbudsImg = 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80&auto=format&fit=crop';
const backpackImg = 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80&auto=format&fit=crop';

export const initialWorkspaces: Workspace[] = [
  {
    id: 'ws-1',
    name: 'Apex Retail Pvt Ltd',
    phoneNumber: '+91 98765 43210',
    wabaId: 'WABA_9921448201',
    plan: 'Growth',
    status: 'Connected',
    qualityRating: 'High'
  },
  {
    id: 'ws-2',
    name: 'Zenith Healthcare',
    phoneNumber: '+91 91234 56789',
    wabaId: 'WABA_8812390192',
    plan: 'Pro',
    status: 'Connected',
    qualityRating: 'High'
  },
  {
    id: 'ws-3',
    name: 'UrbanFurnish Living',
    phoneNumber: '+91 99887 76655',
    wabaId: 'WABA_7733221100',
    plan: 'Enterprise',
    status: 'Connected',
    qualityRating: 'Medium'
  }
];

export const initialAgents: Agent[] = [
  {
    id: 'agent-1',
    name: 'Rahul Sharma',
    email: 'rahul.s@apexretail.in',
    role: 'Admin',
    status: 'online',
    conversationsCount: 324,
    avgResponseTime: '2m 14s',
    resolvedCount: 289,
    csat: 4.9
  },
  {
    id: 'agent-2',
    name: 'Aman Verma',
    email: 'aman.v@apexretail.in',
    role: 'Agent',
    status: 'online',
    conversationsCount: 276,
    avgResponseTime: '3m 02s',
    resolvedCount: 241,
    csat: 4.7
  },
  {
    id: 'agent-3',
    name: 'Sara Khan',
    email: 'sara.k@apexretail.in',
    role: 'Agent',
    status: 'busy',
    conversationsCount: 198,
    avgResponseTime: '1m 51s',
    resolvedCount: 182,
    csat: 4.8
  },
  {
    id: 'agent-4',
    name: 'Pooja Iyer',
    email: 'pooja.i@apexretail.in',
    role: 'Viewer',
    status: 'offline',
    conversationsCount: 84,
    avgResponseTime: '4m 10s',
    resolvedCount: 78,
    csat: 4.6
  }
];

export const initialProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Titan Apex Chrono Smartwatch',
    price: 4999,
    sku: 'APX-WATCH-01',
    inventory: 142,
    category: 'Wearables',
    status: 'In Stock',
    image: smartwatchImg,
    description: 'Aircraft-grade titanium bezel with AMOLED display, 14-day battery life, and comprehensive health telemetry.'
  },
  {
    id: 'prod-2',
    name: 'AeroPods Pro Wireless ANC',
    price: 2499,
    sku: 'APX-AUDIO-02',
    inventory: 89,
    category: 'Audio',
    status: 'In Stock',
    image: earbudsImg,
    description: 'Active Noise Cancellation earbuds with spatial audio fidelity, IPX5 water resistance, and 32hr playback case.'
  },
  {
    id: 'prod-3',
    name: 'Nomad Shield Commuter Backpack',
    price: 3299,
    sku: 'APX-BAG-03',
    inventory: 14,
    category: 'Accessories',
    status: 'Low Stock',
    image: backpackImg,
    description: 'Waterproof ballistic nylon commuter backpack with padded 16-inch laptop chamber and magnetic Fidlock buckles.'
  }
];

export const initialContacts: Contact[] = [
  {
    id: 'cnt-1',
    name: 'Vikram Malhotra',
    phone: '+91 98201 11223',
    email: 'vikram.m@mumbaiholdings.com',
    tags: ['VIP', 'High Value', 'Mumbai'],
    stage: 'Customer',
    lastContact: '15m ago',
    company: 'Mumbai Holdings Pvt Ltd',
    orderCount: 14,
    lifetimeValue: 48600,
    assignedAgent: 'Rahul Sharma',
    notes: 'Interested in bulk holiday gifting. Follow up on custom engraving option.',
    customFields: {
      'Preferred Courier': 'BlueDart Air',
      'GSTIN': '27AABCU9603R1ZM',
      'Loyalty Tier': 'Platinum'
    },
    activities: [
      { id: 'act-1', type: 'message_received', title: 'Asked about order delivery timing', timestamp: '15m ago' },
      { id: 'act-2', type: 'tag_added', title: 'Tagged as VIP', timestamp: '2 days ago' },
      { id: 'act-3', type: 'campaign_sent', title: 'Received Diwali Mega Offer campaign', timestamp: '5 days ago' }
    ]
  },
  {
    id: 'cnt-2',
    name: 'Ananya Deshmukh',
    phone: '+91 97654 33445',
    email: 'ananya.d@gmail.com',
    tags: ['Lead', 'Website Form', 'Pune'],
    stage: 'Lead',
    lastContact: '1h ago',
    company: 'Self-employed',
    orderCount: 0,
    lifetimeValue: 0,
    assignedAgent: 'Sara Khan',
    notes: 'Inquired about wireless earbuds warranty and return policy.',
    customFields: {
      'Lead Source': 'Instagram Reels Ad',
      'Inquiry Category': 'Product Specs'
    },
    activities: [
      { id: 'act-4', type: 'message_received', title: 'Sent inquiry via WhatsApp Catalog', timestamp: '1h ago' },
      { id: 'act-5', type: 'note_added', title: 'Agent note logged by Sara', timestamp: '45m ago' }
    ]
  },
  {
    id: 'cnt-3',
    name: 'Amitabh Sen',
    phone: '+91 98310 99887',
    email: 'amitabh@senenterprises.in',
    tags: ['Customer', 'Wholesale', 'Kolkata'],
    stage: 'Customer',
    lastContact: '3h ago',
    company: 'Sen Enterprises',
    orderCount: 8,
    lifetimeValue: 124000,
    assignedAgent: 'Aman Verma',
    notes: 'B2B order dispatched via DTDC Surface. Tracking AWB provided.',
    customFields: {
      'GSTIN': '19AAACS1429B1ZU',
      'Credit Terms': 'Net 30'
    },
    activities: [
      { id: 'act-6', type: 'message_sent', title: 'Dispatched tracking link', timestamp: '3h ago' },
      { id: 'act-7', type: 'message_received', title: 'Customer acknowledged receipt', timestamp: '3h ago' }
    ]
  },
  {
    id: 'cnt-4',
    name: 'Priyanka Chopra',
    phone: '+91 98111 22334',
    email: 'priyanka@delhistyle.com',
    tags: ['Prospect', 'Delhi', 'Fashion'],
    stage: 'Prospect',
    lastContact: '1d ago',
    company: 'Studio Priyanka',
    orderCount: 2,
    lifetimeValue: 16500,
    assignedAgent: 'Rahul Sharma',
    customFields: {
      'Store Location': 'Saket, New Delhi'
    },
    activities: [
      { id: 'act-8', type: 'campaign_sent', title: 'Received New Arrivals Catalog', timestamp: '1d ago' }
    ]
  },
  {
    id: 'cnt-5',
    name: 'Rohan Mehra',
    phone: '+91 99000 44556',
    email: 'rohan.mehra@techcorp.io',
    tags: ['Customer', 'Bengaluru', 'Tech'],
    stage: 'Customer',
    lastContact: '2d ago',
    company: 'TechCorp Labs',
    orderCount: 5,
    lifetimeValue: 31200,
    assignedAgent: 'Aman Verma',
    customFields: {
      'Device OS': 'Android'
    },
    activities: [
      { id: 'act-9', type: 'message_received', title: 'Inquired on Titan Watch software updates', timestamp: '2d ago' }
    ]
  },
  {
    id: 'cnt-6',
    name: 'Meera Nair',
    phone: '+91 94471 88990',
    email: 'meera.nair@cochin.org',
    tags: ['VIP', 'Kochi', 'Repeat Buyer'],
    stage: 'VIP',
    lastContact: '4d ago',
    company: 'Nair Trading House',
    orderCount: 19,
    lifetimeValue: 89400,
    assignedAgent: 'Sara Khan',
    customFields: {
      'Loyalty Tier': 'Diamond'
    },
    activities: [
      { id: 'act-10', type: 'message_sent', title: 'VIP Exclusive Discount code sent', timestamp: '4d ago' }
    ]
  }
];

export const initialConversations: Conversation[] = [
  {
    id: 'conv-1',
    contactId: 'cnt-1',
    contactName: 'Vikram Malhotra',
    contactPhone: '+91 98201 11223',
    lastMessage: 'Sure, can you confirm if my Titan Chrono order has been dispatched today?',
    lastMessageTime: '15m ago',
    unreadCount: 1,
    status: 'open',
    assignedAgentId: 'agent-1',
    assignedAgentName: 'Rahul Sharma',
    team: 'Support',
    tags: ['VIP', 'Order Status']
  },
  {
    id: 'conv-2',
    contactId: 'cnt-2',
    contactName: 'Ananya Deshmukh',
    contactPhone: '+91 97654 33445',
    lastMessage: 'Do the AeroPods Pro come with 1 year manufacturer warranty?',
    lastMessageTime: '1h ago',
    unreadCount: 2,
    status: 'pending',
    assignedAgentId: 'agent-3',
    assignedAgentName: 'Sara Khan',
    team: 'Sales',
    tags: ['Lead', 'Specs']
  },
  {
    id: 'conv-3',
    contactId: 'cnt-3',
    contactName: 'Amitabh Sen',
    contactPhone: '+91 98310 99887',
    lastMessage: 'Thank you Aman! The invoice copy and GST details match perfectly.',
    lastMessageTime: '3h ago',
    unreadCount: 0,
    status: 'resolved',
    assignedAgentId: 'agent-2',
    assignedAgentName: 'Aman Verma',
    team: 'Wholesale',
    tags: ['B2B', 'Billing']
  },
  {
    id: 'conv-4',
    contactId: 'cnt-4',
    contactName: 'Priyanka Chopra',
    contactPhone: '+91 98111 22334',
    lastMessage: 'I am planning to order 10 Nomad backpacks for our team. Is there a volume discount?',
    lastMessageTime: '1d ago',
    unreadCount: 0,
    status: 'open',
    assignedAgentId: 'agent-1',
    assignedAgentName: 'Rahul Sharma',
    team: 'Sales',
    tags: ['Bulk Order', 'Discount']
  }
];

export const initialMessages: Record<string, Message[]> = {
  'conv-1': [
    {
      id: 'msg-101',
      conversationId: 'conv-1',
      sender: 'customer',
      text: 'Hello, I placed order #APX-9821 yesterday evening for the Titan Chrono watch.',
      timestamp: 'Today, 10:20 AM',
      status: 'read'
    },
    {
      id: 'msg-102',
      conversationId: 'conv-1',
      sender: 'agent',
      text: 'Good morning Mr. Malhotra! Thank you for reaching out to Apex Retail. Let me quickly check the fulfillment status for #APX-9821.',
      timestamp: 'Today, 10:22 AM',
      status: 'read',
      authorName: 'Rahul Sharma'
    },
    {
      id: 'msg-103',
      conversationId: 'conv-1',
      sender: 'note',
      text: 'Verified customer details. Order marked priority fulfillment via BlueDart Air.',
      timestamp: 'Today, 10:23 AM',
      isPrivateNote: true,
      authorName: 'Rahul Sharma'
    },
    {
      id: 'msg-104',
      conversationId: 'conv-1',
      sender: 'agent',
      text: 'Your package has undergone QC and has been assigned Air AWB #BLUEDART-8821904. It is scheduled for courier handover at 2:00 PM today.',
      timestamp: 'Today, 10:24 AM',
      status: 'read',
      authorName: 'Rahul Sharma'
    },
    {
      id: 'msg-105',
      conversationId: 'conv-1',
      sender: 'customer',
      text: 'Sure, can you confirm if my Titan Chrono order has been dispatched today?',
      timestamp: 'Today, 10:35 AM',
      status: 'read'
    }
  ],
  'conv-2': [
    {
      id: 'msg-201',
      conversationId: 'conv-2',
      sender: 'customer',
      text: 'Hi, I saw your Instagram ad for AeroPods Pro Wireless.',
      timestamp: 'Today, 9:15 AM',
      status: 'read'
    },
    {
      id: 'msg-202',
      conversationId: 'conv-2',
      sender: 'bot',
      text: 'Welcome to Apex Retail! 🎧 You can explore our catalog or tap below to speak with an agent.',
      timestamp: 'Today, 9:15 AM',
      status: 'read'
    },
    {
      id: 'msg-203',
      conversationId: 'conv-2',
      sender: 'customer',
      text: 'Do the AeroPods Pro come with 1 year manufacturer warranty?',
      timestamp: 'Today, 9:40 AM',
      status: 'read'
    }
  ],
  'conv-3': [
    {
      id: 'msg-301',
      conversationId: 'conv-3',
      sender: 'customer',
      text: 'Aman, please share the revised tax invoice with our registered GSTIN.',
      timestamp: 'Yesterday, 4:10 PM',
      status: 'read'
    },
    {
      id: 'msg-302',
      conversationId: 'conv-3',
      sender: 'agent',
      text: 'Hi Mr. Sen, I have attached the verified tax invoice PDF reflecting GSTIN 19AAACS1429B1ZU.',
      timestamp: 'Yesterday, 4:25 PM',
      status: 'read',
      authorName: 'Aman Verma',
      mediaType: 'document',
      mediaName: 'Tax_Invoice_APX_9912.pdf'
    },
    {
      id: 'msg-303',
      conversationId: 'conv-3',
      sender: 'customer',
      text: 'Thank you Aman! The invoice copy and GST details match perfectly.',
      timestamp: 'Yesterday, 5:00 PM',
      status: 'read'
    }
  ],
  'conv-4': [
    {
      id: 'msg-401',
      conversationId: 'conv-4',
      sender: 'customer',
      text: 'I am planning to order 10 Nomad backpacks for our team. Is there a volume discount?',
      timestamp: '1d ago',
      status: 'read'
    }
  ]
};

export const quickRepliesList: QuickReply[] = [
  {
    id: 'qr-1',
    shortcut: '/dispatch',
    title: 'Order Dispatched Status',
    message: 'Your order has been safely packed and dispatched! You can track your real-time shipment via this link: https://apexretail.in/track'
  },
  {
    id: 'qr-2',
    shortcut: '/warranty',
    title: '1-Year Warranty Guarantee',
    message: 'All our electronic products include a 1-year comprehensive replacement warranty covering manufacturing defects. Doorstep pickups are complimentary.'
  },
  {
    id: 'qr-3',
    shortcut: '/gst',
    title: 'B2B GST Billing Support',
    message: 'Yes! We provide official GST tax invoices with input tax credit eligibility. Kindly share your GSTIN and legal trade name.'
  },
  {
    id: 'qr-4',
    shortcut: '/return',
    title: '7-Day Hassle-free Returns',
    message: 'We offer a 7-day hassle-free return window for unopened products in original packaging.'
  }
];

export const initialCampaigns: Campaign[] = [
  {
    id: 'cmp-1',
    name: 'Diwali Festive Mega Offer 2026',
    templateId: 'tpl-1',
    templateName: 'diwali_flash_sale',
    status: 'Completed',
    audienceFilter: 'VIP & High Value Contacts',
    recipientsCount: 10420,
    sentCount: 10420,
    deliveredCount: 9840,
    readCount: 8921,
    repliedCount: 1284,
    createdAt: '2026-09-20',
    metaCost: 8127,
    platformCost: 0
  },
  {
    id: 'cmp-2',
    name: 'Titan Watch V2 Product Launch',
    templateId: 'tpl-2',
    templateName: 'new_product_launch',
    status: 'Running',
    audienceFilter: 'All Customers (Purchased >= 1)',
    recipientsCount: 5230,
    sentCount: 5230,
    deliveredCount: 5012,
    readCount: 4812,
    repliedCount: 621,
    createdAt: '2026-09-25',
    metaCost: 4079,
    platformCost: 0
  },
  {
    id: 'cmp-3',
    name: 'Cart Abandonment Recovery 24h',
    templateId: 'tpl-3',
    templateName: 'abandoned_cart_reminder',
    status: 'Scheduled',
    audienceFilter: 'Stage: Lead & Prospect',
    recipientsCount: 1850,
    sentCount: 0,
    deliveredCount: 0,
    readCount: 0,
    repliedCount: 0,
    scheduledTime: 'Tomorrow at 10:00 AM',
    createdAt: '2026-09-26',
    metaCost: 1443,
    platformCost: 0
  }
];

export const initialTemplates: WhatsAppTemplate[] = [
  {
    id: 'tpl-1',
    name: 'diwali_flash_sale',
    category: 'Marketing',
    status: 'Approved',
    language: 'English',
    headerType: 'IMAGE',
    body: 'Celebrate this festive season with exclusive savings, {{1}}! ✨ Enjoy flat 25% off on our Titan Apex Chrono Smartwatch and premium audio gear. Use voucher code DIWALI25 at checkout. Valid until midnight Sunday.',
    footer: 'Apex Retail Official Store',
    buttons: [
      { type: 'URL', text: 'Shop Diwali Deals', value: 'https://apexretail.in/diwali' },
      { type: 'QUICK_REPLY', text: 'Talk to Sales' }
    ],
    lastUpdated: '2026-09-18'
  },
  {
    id: 'tpl-2',
    name: 'order_update',
    category: 'Utility',
    status: 'Approved',
    language: 'English',
    headerType: 'TEXT',
    headerText: 'Order Confirmation #{{1}}',
    body: 'Hi {{2}}, your order #{{1}} has been confirmed and is being prepped at our Mumbai warehouse. Estimated delivery date: {{3}}. Thank you for choosing Apex Retail!',
    footer: 'Reply HELP for live agent assistance',
    buttons: [
      { type: 'URL', text: 'Track Order', value: 'https://apexretail.in/track/{{1}}' }
    ],
    lastUpdated: '2026-09-12'
  },
  {
    id: 'tpl-3',
    name: 'otp_verification',
    category: 'Authentication',
    status: 'Approved',
    language: 'English',
    body: '{{1}} is your Apex Retail account verification code. For your security, never share this OTP with anyone, including our support agents. Valid for 10 minutes.',
    footer: 'Security Automated Notice',
    buttons: [
      { type: 'QUICK_REPLY', text: 'Copy Code' }
    ],
    lastUpdated: '2026-08-30'
  },
  {
    id: 'tpl-4',
    name: 'abandoned_cart_reminder',
    category: 'Marketing',
    status: 'Pending',
    language: 'English',
    headerType: 'IMAGE',
    body: 'Hi {{1}}, looks like you left {{2}} in your cart! Complete your purchase today and enjoy complimentary priority shipping with code CARTFREESHIP.',
    footer: 'Apex Retail',
    buttons: [
      { type: 'URL', text: 'Complete Purchase', value: 'https://apexretail.in/checkout' }
    ],
    lastUpdated: '2026-09-24'
  }
];

export const initialChatbotNodes: FlowNode[] = [
  {
    id: 'node-trigger',
    type: 'trigger',
    title: 'Customer Sends Message',
    x: 100,
    y: 200,
    data: {
      message: 'Triggered on any inbound message or keyword like "hi", "hello", "menu"'
    }
  },
  {
    id: 'node-welcome',
    type: 'text',
    title: 'Welcome Message',
    x: 400,
    y: 200,
    data: {
      message: 'Hello! 👋 Welcome to Apex Retail. How can our team assist you today?'
    }
  },
  {
    id: 'node-buttons',
    type: 'buttons',
    title: 'Main Menu Selection',
    x: 720,
    y: 200,
    data: {
      message: 'Please choose an option to proceed:',
      buttons: ['Track My Order', 'Product Catalog', 'Talk to Agent']
    }
  },
  {
    id: 'node-ai-sales',
    type: 'ai_agent',
    title: 'AI Product Advisor',
    x: 1050,
    y: 100,
    data: {
      prompt: 'Act as a product specialist for Apex Retail. Answer specifications, compare models, and share catalog links.'
    }
  },
  {
    id: 'node-assign-support',
    type: 'assign_agent',
    title: 'Route to Human Support',
    x: 1050,
    y: 340,
    data: {
      agentName: 'Support Queue (Round-Robin)'
    }
  }
];

export const initialChatbotConnections: FlowConnection[] = [
  { id: 'conn-1', sourceNodeId: 'node-trigger', targetNodeId: 'node-welcome' },
  { id: 'conn-2', sourceNodeId: 'node-welcome', targetNodeId: 'node-buttons' },
  { id: 'conn-3', sourceNodeId: 'node-buttons', targetNodeId: 'node-ai-sales', sourceHandle: 'Product Catalog' },
  { id: 'conn-4', sourceNodeId: 'node-buttons', targetNodeId: 'node-assign-support', sourceHandle: 'Talk to Agent' }
];

export const initialAIAgentConfig: AIAgentConfig = {
  enabled: true,
  personality: 'Professional',
  responseLength: 'Balanced',
  language: 'Auto detect',
  escalateUncertain: true,
  confidenceThreshold: 85,
  websiteUrl: 'https://apexretail.in',
  lastSyncedWebsite: 'Today at 06:30 AM (28 pages indexed)',
  manualKnowledge: 'Apex Retail is an authorized premium electronics distributor founded in 2021. Products come with 1-year brand warranty. Return window is 7 days. Shipping takes 2-4 business days across India.',
  faqs: [
    {
      id: 'faq-1',
      question: 'What is the return policy for smartwatches and audio accessories?',
      answer: 'We provide a 7-day return guarantee for items in undamaged, unopened condition. Defective units receive doorstep replacement within 48 hours.'
    },
    {
      id: 'faq-2',
      question: 'Do you offer bulk corporate or festive gifting discounts?',
      answer: 'Yes! Orders exceeding 10 units qualify for custom volume pricing and optional logo engraving. Please ask for the wholesale team.'
    },
    {
      id: 'faq-3',
      question: 'How do I track my active courier delivery?',
      answer: 'Once dispatched, an SMS and WhatsApp message with your tracking AWB link is automatically sent. You can also type your order number here.'
    }
  ],
  documents: [
    { id: 'doc-1', name: 'Apex_Product_Catalog_Q3_2026.pdf', size: '4.8 MB', uploadedAt: 'Sep 21, 2026', status: 'Ready' },
    { id: 'doc-2', name: 'Warranty_Service_Policy_Terms.docx', size: '1.2 MB', uploadedAt: 'Sep 18, 2026', status: 'Ready' }
  ]
};

export const initialIntegrations: Integration[] = [
  {
    id: 'int-whatsapp',
    name: 'WhatsApp Cloud API',
    description: 'Official Meta Graph API gateway for high-throughput enterprise messaging.',
    icon: 'MessageSquare',
    category: 'Communication',
    connected: true,
    lastSync: 'Continuous Webhook Active'
  },
  {
    id: 'int-shopify',
    name: 'Shopify Storefront',
    description: 'Sync customer orders, abandoned carts, and product catalog inventory.',
    icon: 'ShoppingBag',
    category: 'E-commerce',
    connected: true,
    lastSync: 'Synced 12m ago (142 SKUs)'
  },
  {
    id: 'int-woocommerce',
    name: 'WooCommerce',
    description: 'Connect WordPress WooCommerce stores to automate order updates.',
    icon: 'Store',
    category: 'E-commerce',
    connected: false
  },
  {
    id: 'int-hubspot',
    name: 'HubSpot CRM',
    description: 'Bi-directional sync of WhatsApp conversations, contacts, and deal stages.',
    icon: 'Users',
    category: 'CRM',
    connected: true,
    lastSync: 'Synced 1h ago'
  },
  {
    id: 'int-zoho',
    name: 'Zoho CRM',
    description: 'Push inbound WhatsApp leads into Zoho CRM pipelines automatically.',
    icon: 'Briefcase',
    category: 'CRM',
    connected: false
  },
  {
    id: 'int-sheets',
    name: 'Google Sheets',
    description: 'Append live WhatsApp leads and campaign responses into your spreadsheets.',
    icon: 'FileSpreadsheet',
    category: 'Productivity',
    connected: true,
    lastSync: 'Synced 2m ago'
  },
  {
    id: 'int-zapier',
    name: 'Zapier Automation',
    description: 'Connect WhatsApp events with 5,000+ business applications.',
    icon: 'Zap',
    category: 'Productivity',
    connected: true,
    lastSync: 'Active Trigger'
  },
  {
    id: 'int-razorpay',
    name: 'Razorpay Payments',
    description: 'Generate WhatsApp native UPI and credit card payment links inside chat.',
    icon: 'CreditCard',
    category: 'Payments',
    connected: true,
    lastSync: 'Webhook live'
  }
];

export const initialSuperAdminTenants: BusinessTenant[] = [
  {
    id: 'tnt-1',
    name: 'Apex Retail Pvt Ltd',
    plan: 'Growth',
    usersCount: 8,
    whatsappStatus: 'Connected',
    phoneNumber: '+91 98765 43210',
    wabaId: 'WABA_9921448201',
    messagesSent: 82450,
    aiRequests: 42230,
    mrr: 2999,
    status: 'Active',
    joinedDate: '2026-03-12',
    qualityRating: 'High',
    ownerEmail: 'admin@apexretail.in'
  },
  {
    id: 'tnt-2',
    name: 'UrbanFurnish Living',
    plan: 'Enterprise',
    usersCount: 24,
    whatsappStatus: 'Connected',
    phoneNumber: '+91 99887 76655',
    wabaId: 'WABA_7733221100',
    messagesSent: 194200,
    aiRequests: 89400,
    mrr: 14999,
    status: 'Active',
    joinedDate: '2026-01-10',
    qualityRating: 'High',
    ownerEmail: 'tech@urbanfurnish.co'
  },
  {
    id: 'tnt-3',
    name: 'Zenith Healthcare Clinics',
    plan: 'Pro',
    usersCount: 12,
    whatsappStatus: 'Connected',
    phoneNumber: '+91 91234 56789',
    wabaId: 'WABA_8812390192',
    messagesSent: 68120,
    aiRequests: 28400,
    mrr: 6999,
    status: 'Active',
    joinedDate: '2026-04-05',
    qualityRating: 'High',
    ownerEmail: 'dr.sharma@zenithhealth.org'
  },
  {
    id: 'tnt-4',
    name: 'Nexus Logistics Express',
    plan: 'Pro',
    usersCount: 16,
    whatsappStatus: 'Connected',
    phoneNumber: '+91 98330 11992',
    wabaId: 'WABA_6622119933',
    messagesSent: 142000,
    aiRequests: 18420,
    mrr: 6999,
    status: 'Active',
    joinedDate: '2026-02-18',
    qualityRating: 'Medium',
    ownerEmail: 'ops@nexuslogistics.in'
  },
  {
    id: 'tnt-5',
    name: 'Gourmet Delight Foods',
    plan: 'Growth',
    usersCount: 5,
    whatsappStatus: 'Connected',
    phoneNumber: '+91 97112 33441',
    wabaId: 'WABA_5544332211',
    messagesSent: 34100,
    aiRequests: 9200,
    mrr: 2999,
    status: 'Active',
    joinedDate: '2026-05-20',
    qualityRating: 'High',
    ownerEmail: 'orders@gourmetdelight.in'
  },
  {
    id: 'tnt-6',
    name: 'FinPulse Wealth Advisors',
    plan: 'Growth',
    usersCount: 4,
    whatsappStatus: 'Restricted',
    phoneNumber: '+91 99220 55667',
    wabaId: 'WABA_4433221100',
    messagesSent: 12400,
    aiRequests: 3200,
    mrr: 2999,
    status: 'Suspended',
    joinedDate: '2026-06-01',
    qualityRating: 'Low',
    ownerEmail: 'compliance@finpulse.biz'
  },
  {
    id: 'tnt-7',
    name: 'CloudBazaar Electronics',
    plan: 'Free',
    usersCount: 2,
    whatsappStatus: 'Connected',
    phoneNumber: '+91 96541 22883',
    wabaId: 'WABA_3322110099',
    messagesSent: 890,
    aiRequests: 140,
    mrr: 0,
    status: 'Trial',
    joinedDate: '2026-09-15',
    qualityRating: 'High',
    ownerEmail: 'hello@cloudbazaar.shop'
  }
];

export const systemHealthServices: SystemServiceHealth[] = [
  { name: 'Core API Gateway', status: 'Healthy', latency: '38ms', uptime: '99.99%', details: '4 edge clusters handling 2,400 req/sec' },
  { name: 'MongoDB Primary Replica', status: 'Healthy', latency: '4.2ms', uptime: '100%', details: '3-node replica set, 41% connection pool capacity' },
  { name: 'Redis Cache & Session Hub', status: 'Healthy', latency: '1.2ms', uptime: '100%', details: 'Cluster memory usage at 3.2 GB of 16 GB' },
  { name: 'BullMQ Async Campaign Workers', status: 'Healthy', latency: '14ms', uptime: '99.98%', details: '12 worker threads active, 0 dead letter queue jobs' },
  { name: 'WhatsApp Cloud API Webhooks', status: 'Healthy', latency: '82ms', uptime: '99.95%', details: 'Meta Graph API v21.0 - 0 drop rate past 24h' },
  { name: 'AI Provider & Gemini LLM Pipeline', status: 'Healthy', latency: '320ms', uptime: '99.92%', details: 'Gemini 2.5/Flash edge router, 0 rate limit incidents' },
  { name: 'S3 Media Storage & CDN', status: 'Healthy', latency: '45ms', uptime: '100%', details: 'Origin response time 42ms with CloudFront caching' }
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: 'log-1',
    adminName: 'SaaS Super Admin (khubaib)',
    action: 'tenant.plan_updated',
    targetBusiness: 'Apex Retail Pvt Ltd',
    ipAddress: '103.21.144.92',
    timestamp: '2026-09-27 08:42:10',
    details: 'Upgraded subscription tier from Free to Growth. Added 10,000 monthly broadcast quota.',
    level: 'info'
  },
  {
    id: 'log-2',
    adminName: 'Security Automation Watchdog',
    action: 'tenant.suspended',
    targetBusiness: 'FinPulse Wealth Advisors',
    ipAddress: '10.0.4.12 (Internal)',
    timestamp: '2026-09-26 14:15:33',
    details: 'Meta policy violation flag received. Excessive user spam reports lowered quality rating to Red.',
    level: 'critical'
  },
  {
    id: 'log-3',
    adminName: 'SaaS Super Admin (khubaib)',
    action: 'waba.token_rotated',
    targetBusiness: 'UrbanFurnish Living',
    ipAddress: '103.21.144.92',
    timestamp: '2026-09-25 19:30:00',
    details: 'System user permanent Graph API access token renewed successfully.',
    level: 'info'
  },
  {
    id: 'log-4',
    adminName: 'SaaS Super Admin (khubaib)',
    action: 'campaign.broadcast_force_paused',
    targetBusiness: 'CloudBazaar Electronics',
    ipAddress: '103.21.144.92',
    timestamp: '2026-09-24 11:05:12',
    details: 'Broadcast campaign stopped due to unverified recipient phone list format.',
    level: 'warning'
  }
];
