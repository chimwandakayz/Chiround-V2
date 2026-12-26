import { LanguageCode } from '../types/database';

export interface Translations {
  appName: string;
  tagline: string;
  brandNotice: string;
  nav: {
    clubs: string;
    createClub: string;
    joinClub: string;
    profile: string;
    schema: string;
    logout: string;
    switchPersona: string;
    notifications: string;
  };
  roles: {
    organizer: string;
    treasurer: string;
    officer: string;
    member: string;
    organizerDesc: string;
    treasurerDesc: string;
    officerDesc: string;
    memberDesc: string;
  };
  modes: {
    rotating: string;
    rotatingDesc: string;
    partner_held: string;
    partner_heldDesc: string;
  };
  frequencies: {
    daily: string;
    weekly: string;
    fortnightly: string;
    monthly: string;
    custom: string;
  };
  currencies: {
    usd: string;
    zig: string;
    zar: string;
  };
  paymentMethods: {
    ecocash: string;
    onemoney: string;
    innbucks: string;
    bank_transfer: string;
    cash: string;
    mukuru_diaspora: string;
    other: string;
  };
  clubs: {
    myClubs: string;
    emptyClubs: string;
    emptyClubsDesc: string;
    createBtn: string;
    joinBtn: string;
    modeLabel: string;
    currencyLabel: string;
    contributionLabel: string;
    frequencyLabel: string;
    shareOutDateLabel: string;
    earlyExitPenalty: string;
    membersCount: string;
    statusActive: string;
    detailsBtn: string;
    constitution: string;
  };
  finance: {
    totalPot: string;
    confirmedTotal: string;
    pendingTotal: string;
    expectedCycle: string;
    recordPaymentBtn: string;
    treasurerQueueBtn: string;
    exchangeRatesBtn: string;
    statementTab: string;
    ledgerTab: string;
    payoutsTab: string;
    myStanding: string;
    totalContributed: string;
    pendingApproval: string;
    arrears: string;
    receipts: string;
    viewReceipt: string;
    noPaymentsYet: string;
    pendingVerificationNotice: string;
    twoOfficerRuleNotice: string;
    proportionalShareNotice: string;
    projectedShare: string;
    rotationCycle: string;
    currentRecipient: string;
    twoOfficerApprovalsRequired: string;
    officerVotesCount: string;
    voteYesBtn: string;
    voteNoBtn: string;
    payoutApproved: string;
    payoutPending: string;
    payoutDisbursed: string;
    whatsappReminderBtn: string;
  };
  governance: {
    ballotsTab: string;
    disputesTab: string;
    fraudTab: string;
    transparencyTab: string;
    handoverBtn: string;
    activeBallots: string;
    closedBallots: string;
    createBallotBtn: string;
    castVoteBtn: string;
    alreadyVoted: string;
    deadline: string;
    options: string;
    results: string;
    votesCount: string;
    fileDisputeBtn: string;
    disputesList: string;
    noDisputes: string;
    fraudAlertsTitle: string;
    fraudAdvisoryNotice: string;
    noFraudAlerts: string;
    exportCsvBtn: string;
    whatsappSummaryBtn: string;
    printReportBtn: string;
    notificationsTitle: string;
    markAllRead: string;
    noNotifications: string;
    transparencyTitle: string;
    transparencySubtitle: string;
    verifiedReceiptsCount: string;
  };
  trustScore: {
    title: string;
    subtitle: string;
    overallRating: string;
    viewBreakdownBtn: string;
    pillarConsistency: string;
    pillarDisputes: string;
    pillarRecords: string;
    pillarReporting: string;
    pillarGovernance: string;
    irregularIncomeGuaranteeTitle: string;
    irregularIncomeGuaranteeDesc: string;
    nonCreditRatingTitle: string;
    nonCreditRatingDesc: string;
    deterministicBadge: string;
    recommendationsTitle: string;
    shareScoreBtn: string;
    copiedLabel: string;
  };
  level4: {
    heroBadge: string;
    heroSummary: string;
    inspectSqlBtn: string;
    mobileClubs: string;
    mobileNew: string;
    mobileJoin: string;
    mobilePersona: string;
    mobileSql: string;
    currencyLedgersTitle: string;
    currencyIsolationNotice: string;
    allCurrencies: string;
    exportCurrencyCsv: string;
    usdLedgerName: string;
    zigLedgerName: string;
    zarLedgerName: string;
    overdueMembers: string;
    clubsCountLabel: string;
    onlineLabel: string;
    offlineLabel: string;
    simulateOfflineBtn: string;
    goOnlineBtn: string;
    queuedLabel: string;
    syncNowBtn: string;
    syncingLabel: string;
    syncResultNotice: string;
    queuedOfflineSaved: string;
    installAppBtn: string;
    installIosBtn: string;
    remindersBtn: string;
    remindersTitle: string;
    remindersSubtitle: string;
    remindersEnabled: string;
    daysBeforeDue: string;
    notifyOverdue: string;
    reminderCadence: string;
    customMessage: string;
    saveRemindersBtn: string;
    sendRemindersNowBtn: string;
    scheduleConfigTitle: string;
    updateScheduleBtn: string;
    statusOnTrack: string;
    statusPartialProgress: string;
    statusDueSoon: string;
    statusOverdue: string;
    nextDueDate: string;
    irregularIncomeProtectedTag: string;
  };
  paymentModal: {
    title: string;
    amountLabel: string;
    amountHelp: string;
    methodLabel: string;
    referenceLabel: string;
    referencePlaceholder: string;
    referenceHelp: string;
    dateLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitClaimBtn: string;
    submitting: string;
    success: string;
    duplicateRefError: string;
  };
  treasurerModal: {
    title: string;
    subtitle: string;
    emptyQueue: string;
    confirmBtn: string;
    rejectBtn: string;
    confirmSuccess: string;
    rejectReasonPrompt: string;
    rejectionReasonPlaceholder: string;
    rejectSubmitBtn: string;
  };
  receiptModal: {
    title: string;
    receiptNo: string;
    paidBy: string;
    club: string;
    amount: string;
    method: string;
    reference: string;
    date: string;
    status: string;
    verifiedBy: string;
    sha256Seal: string;
    shareWhatsApp: string;
    close: string;
    nonCustodialDisclaimer: string;
  };
  createModal: {
    title: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    clubName: string;
    clubNamePlaceholder: string;
    description: string;
    descriptionPlaceholder: string;
    selectMode: string;
    selectCurrency: string;
    currencyWarning: string;
    contributionAmount: string;
    contributionPlaceholder: string;
    frequency: string;
    shareOutDate: string;
    shareOutDateHelp: string;
    earlyExitPenaltyPct: string;
    earlyExitPenaltyHelp: string;
    submitBtn: string;
    cancelBtn: string;
    nextBtn: string;
    backBtn: string;
    creating: string;
  };
  members: {
    title: string;
    role: string;
    status: string;
    joined: string;
    inviteMemberBtn: string;
    manageRole: string;
    promoteToTreasurer: string;
    promoteToOfficer: string;
    makeRegularMember: string;
    cannotDemoteSoleOrganizer: string;
    twoOfficersRequiredNotice: string;
  };
  invites: {
    title: string;
    desc: string;
    codeLabel: string;
    expiresIn: string;
    whatsappShare: string;
    copyLink: string;
    copied: string;
    joinTitle: string;
    joinDesc: string;
    enterCode: string;
    codePlaceholder: string;
    verifyCodeBtn: string;
    acceptAndJoinBtn: string;
    joinSuccess: string;
    invalidCode: string;
    alreadyMember: string;
    whatsappMessageTemplate: string;
  };
  audit: {
    title: string;
    subtitle: string;
    hashLabel: string;
    prevHashLabel: string;
    genesis: string;
    verifiedChain: string;
    tamperProofNotice: string;
  };
  auth: {
    signIn: string;
    signUp: string;
    phoneLabel: string;
    phonePlaceholder: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    languageLabel: string;
    demoNote: string;
    switchUserHint: string;
    currentActivePersona: string;
  };
  common: {
    save: string;
    cancel: string;
    close: string;
    confirm: string;
    loading: string;
    error: string;
    success: string;
    active: string;
    date: string;
    action: string;
    verified: string;
  };
}

export const translations: Record<LanguageCode, Translations> = {
  en: {
    appName: 'ChiRound',
    tagline: 'Smart Savings. Simple Trust.',
    brandNotice: 'ChiRound never holds, custodies, or transfers money. All funds remain in your club members\' direct accounts.',
    nav: {
      clubs: 'Savings Clubs',
      createClub: 'New Club',
      joinClub: 'Join Club',
      profile: 'My Profile',
      schema: 'Database & RLS',
      logout: 'Sign Out',
      switchPersona: 'Switch Test Persona',
      notifications: 'Notifications',
    },
    roles: {
      organizer: 'Chairman',
      treasurer: 'Treasurer',
      officer: 'Loss Control Officer',
      member: 'Member',
      organizerDesc: 'Presides over the club as Chairman, sets constitution rules, and manages member invitations.',
      treasurerDesc: 'Confirms or rejects payments and reconciles the club ledger.',
      officerDesc: 'Loss Control Officer oversees financial integrity, risk mitigation, and multi-signature payout approvals.',
      memberDesc: 'Records contribution proof, tracks balance, and participates in votes.',
    },
    modes: {
      rotating: 'Rotating Payout (ROSCA)',
      rotatingDesc: 'Classic Mukando: members contribute a fixed sum every cycle and take turns receiving the pooled pot. Requires 2 officer approvals.',
      partner_held: 'Partner-Held Savings (ASCA)',
      partner_heldDesc: 'Accumulating pot held in a verified group account (POSB/EcoCash/Bank). Pot is shared proportionally on the set date.',
    },
    frequencies: {
      daily: 'Daily',
      weekly: 'Weekly',
      fortnightly: 'Fortnightly',
      monthly: 'Monthly',
      custom: 'Income Cycle / Custom',
    },
    currencies: {
      usd: 'USD ($)',
      zig: 'ZiG (Zimbabwe Gold)',
      zar: 'ZAR (South African Rand R)',
    },
    paymentMethods: {
      ecocash: 'EcoCash (Mobile Money)',
      onemoney: 'OneMoney (NetOne)',
      innbucks: 'InnBucks (Simbisa)',
      bank_transfer: 'Bank Transfer (POSB / CBZ / CABS / Stanbic)',
      cash: 'Direct Cash (In Person)',
      mukuru_diaspora: 'Mukuru / Diaspora Remittance',
      other: 'Other Channel',
    },
    clubs: {
      myClubs: 'My Savings Clubs',
      emptyClubs: 'No savings clubs found',
      emptyClubsDesc: 'You are not enrolled in any savings clubs yet. Create a new club or enter an invite code to join one.',
      createBtn: 'Create a Club',
      joinBtn: 'Join with Code',
      modeLabel: 'Club Mode',
      currencyLabel: 'Ledger Currency',
      contributionLabel: 'Contribution',
      frequencyLabel: 'Frequency',
      shareOutDateLabel: 'Share-Out Date',
      earlyExitPenalty: 'Early Exit Penalty',
      membersCount: 'Members',
      statusActive: 'Active',
      detailsBtn: 'Open Club Dashboard',
      constitution: 'Constitution & Rules',
    },
    finance: {
      totalPot: 'Club Group Pot',
      confirmedTotal: 'Confirmed Contributions',
      pendingTotal: 'Pending Review',
      expectedCycle: 'Target per Cycle',
      recordPaymentBtn: 'Record Payment (I Paid)',
      treasurerQueueBtn: 'Review Pending Payments',
      exchangeRatesBtn: 'Exchange Rates & Conversion',
      statementTab: 'My Statement',
      ledgerTab: 'Club Ledger & Balances',
      payoutsTab: 'Payouts & Approvals',
      myStanding: 'Personal Financial Standing',
      totalContributed: 'Total Confirmed Paid',
      pendingApproval: 'Awaiting Treasurer Review',
      arrears: 'Outstanding Arrears',
      receipts: 'Digital Receipts',
      viewReceipt: 'View Digital Receipt',
      noPaymentsYet: 'No payments recorded for this club yet.',
      pendingVerificationNotice: 'Payments are unconfirmed until approved by the Treasurer. Unconfirmed amounts are never counted in the official group pot.',
      twoOfficerRuleNotice: 'Multi-Sig Governance Rule: Every payout release requires affirmative votes from two distinct active officers (Chairman, Treasurer, or Loss Control Officer).',
      proportionalShareNotice: 'Mode B Proportional Share Formula: Each member\'s payout is calculated as (Member\'s Confirmed Total / Club Total) × Pot.',
      projectedShare: 'Projected Share-Out Value',
      rotationCycle: 'Rotation Cycle',
      currentRecipient: 'Scheduled Recipient',
      twoOfficerApprovalsRequired: 'Two Loss Control Approvals Required',
      officerVotesCount: 'Loss Control Approvals',
      voteYesBtn: 'Approve Payout (Loss Control Vote)',
      voteNoBtn: 'Decline Payout',
      payoutApproved: 'Approved for Disbursal',
      payoutPending: 'Awaiting Loss Control Approvals',
      payoutDisbursed: 'Disbursed to Member',
      whatsappReminderBtn: 'Send WhatsApp Reminder',
    },
    governance: {
      ballotsTab: 'Democratic Ballots',
      disputesTab: 'Dispute Resolution',
      fraudTab: 'Smart Fraud Alerts',
      transparencyTab: 'Transparency Dashboard',
      handoverBtn: 'Leadership Handover',
      activeBallots: 'Active Referendums',
      closedBallots: 'Past Ballots',
      createBallotBtn: 'New Club Ballot',
      castVoteBtn: 'Cast My Vote',
      alreadyVoted: 'Vote Recorded',
      deadline: 'Voting Deadline',
      options: 'Ballot Choices',
      results: 'Poll Results',
      votesCount: 'Votes Cast',
      fileDisputeBtn: 'File a Dispute',
      disputesList: 'Club Disputes',
      noDisputes: 'No disputes recorded. All financial reconciliations are in good standing.',
      fraudAlertsTitle: 'Smart Fraud Detection (Advisory Alerts)',
      fraudAdvisoryNotice: 'Advisory Only: Alerts inform officials of irregular patterns. ChiRound never automatically penalizes members.',
      noFraudAlerts: 'Zero suspicious patterns detected. All records adhere to club integrity rules.',
      exportCsvBtn: 'Download Financial CSV',
      whatsappSummaryBtn: 'WhatsApp Summary Copy',
      printReportBtn: 'Print / Save Report',
      notificationsTitle: 'In-App Notifications',
      markAllRead: 'Mark all as read',
      noNotifications: 'You are all caught up! No unread notifications.',
      transparencyTitle: 'Financial Transparency Audit Report',
      transparencySubtitle: 'Complete public ledger summary accessible to all verified club members.',
      verifiedReceiptsCount: 'Verified Receipts',
    },
    trustScore: {
      title: 'ChiRound Trust Score',
      subtitle: 'Transparent operational reliability indicator — not a credit rating or financial guarantee.',
      overallRating: 'Club Operational Reliability',
      viewBreakdownBtn: 'View Score Breakdown',
      pillarConsistency: 'Contribution Consistency',
      pillarDisputes: 'Dispute Resolution Performance',
      pillarRecords: 'Financial Record Completeness',
      pillarReporting: 'Timely Reporting & Velocity',
      pillarGovernance: 'Governance Compliance',
      irregularIncomeGuaranteeTitle: 'Irregular Income Protection Guarantee',
      irregularIncomeGuaranteeDesc: 'Never unfairly penalises members with fluctuating or seasonal incomes; partial and micro-payments count positively.',
      nonCreditRatingTitle: 'Not a Credit Rating or Financial Guarantee',
      nonCreditRatingDesc: 'This score measures internal ledger transparency and governance discipline only. It is computed read-only from verified records and cannot be manually altered by club officials.',
      deterministicBadge: 'Read-Only Deterministic Score (Tamper-Locked)',
      recommendationsTitle: 'Transparency & Improvement Notes',
      shareScoreBtn: 'Copy Score Summary',
      copiedLabel: 'Summary Copied',
    },
    level4: {
      heroBadge: 'Zimbabwe Intelligence Engine · Isolated USD & ZiG/ZWG Ledgers · Offline Sync Ready',
      heroSummary: 'ChiRound records contributions, verifies payment proof, and enforces multi-signature governance for rotating Mukando (ROSCA) and partner-held clubs (ASCA). Funds stay strictly in members\' own accounts.',
      inspectSqlBtn: 'Inspect PostgreSQL RLS',
      mobileClubs: 'Clubs',
      mobileNew: 'New Club',
      mobileJoin: 'Join',
      mobilePersona: 'Persona',
      mobileSql: 'SQL',
      currencyLedgersTitle: 'Segregated Currency Ledgers',
      currencyIsolationNotice: 'Strict Currency Isolation: USD, Zimbabwe Gold (ZiG/ZWG), and ZAR totals are tracked on separate ledgers and are never silently converted or combined.',
      allCurrencies: 'All Ledgers',
      exportCurrencyCsv: 'Export CSV',
      usdLedgerName: 'US Dollar Ledger (USD)',
      zigLedgerName: 'Zimbabwe Gold Ledger (ZiG / ZWG)',
      zarLedgerName: 'South African Rand Ledger (ZAR)',
      overdueMembers: 'Overdue Members',
      clubsCountLabel: 'Active Clubs',
      onlineLabel: 'Online · Sync Ready',
      offlineLabel: 'Offline Mode · Local Safe Queue',
      simulateOfflineBtn: 'Test Offline Mode',
      goOnlineBtn: 'Reconnect Online',
      queuedLabel: 'Pending Offline Claims',
      syncNowBtn: 'Safe Sync Now',
      syncingLabel: 'Synchronising...',
      syncResultNotice: 'Synchronised safely with duplicate protection. Claims remain pending until verified by Treasurer.',
      queuedOfflineSaved: 'Saved safely to offline queue with idempotency protection. Sync when internet returns.',
      installAppBtn: 'Install App',
      installIosBtn: 'Install on iOS',
      remindersBtn: 'Reminders & Schedule',
      remindersTitle: 'Savings Schedule & Reminders',
      remindersSubtitle: 'Configure due-date notices, track overdue cycles fairly, and adjust contribution targets.',
      remindersEnabled: 'Enable Contribution Reminders',
      daysBeforeDue: 'Days Before Cycle Due Date',
      notifyOverdue: 'Flag Overdue Cycles (Non-Punitive)',
      reminderCadence: 'Reminder Cadence',
      customMessage: 'Custom Reminder Message',
      saveRemindersBtn: 'Save Reminder Rules',
      sendRemindersNowBtn: 'Dispatch In-App Reminders Now',
      scheduleConfigTitle: 'Flexible Savings Target & Cadence',
      updateScheduleBtn: 'Update Contribution Rules',
      statusOnTrack: 'On Track',
      statusPartialProgress: 'Partial Progress (Protected)',
      statusDueSoon: 'Due Soon',
      statusOverdue: 'Overdue',
      nextDueDate: 'Next Cycle Due',
      irregularIncomeProtectedTag: 'Partial payment recognised',
    },
    paymentModal: {
      title: 'Record Payment Proof (I Paid)',
      amountLabel: 'Amount Paid',
      amountHelp: 'Flexible payments supported: enter full, partial, or advance contribution.',
      methodLabel: 'Payment Channel',
      referenceLabel: 'Transaction Reference / Approval Code',
      referencePlaceholder: 'e.g., MP260114.1209.A10284 or Cash Ref',
      referenceHelp: 'Must be unique. Duplicate references are rejected to prevent double accounting.',
      dateLabel: 'Payment Date',
      notesLabel: 'Notes / Additional Context',
      notesPlaceholder: 'e.g., Paid via EcoCash merchant code at Mbare market stall.',
      submitClaimBtn: 'Submit Payment for Verification',
      submitting: 'Hashing & Submitting...',
      success: 'Payment recorded! Awaiting Treasurer confirmation.',
      duplicateRefError: 'This transaction reference code has already been recorded for this club.',
    },
    treasurerModal: {
      title: 'Treasurer Verification Queue',
      subtitle: 'Review incoming payment claims. Confirmed amounts update member balances and write to the immutable history log.',
      emptyQueue: 'All caught up! No pending payment claims awaiting review.',
      confirmBtn: 'Confirm Payment',
      rejectBtn: 'Reject',
      confirmSuccess: 'Payment confirmed and signed into club ledger.',
      rejectReasonPrompt: 'Reason for Rejection',
      rejectionReasonPlaceholder: 'e.g. Reference code not found on bank statement, or amount mismatch.',
      rejectSubmitBtn: 'Confirm Rejection',
    },
    receiptModal: {
      title: 'Official ChiRound Digital Receipt',
      receiptNo: 'Receipt Number',
      paidBy: 'Member Name',
      club: 'Savings Club',
      amount: 'Amount Paid',
      method: 'Payment Channel',
      reference: 'Reference Code',
      date: 'Payment Date',
      status: 'Verification Status',
      verifiedBy: 'Verified By Treasurer',
      sha256Seal: 'Cryptographic SHA-256 Audit Seal',
      shareWhatsApp: 'Share Receipt on WhatsApp',
      close: 'Close Receipt',
      nonCustodialDisclaimer: 'ChiRound is a non-custodial record-keeping system. This receipt certifies reconciliation of direct payment.',
    },
    createModal: {
      title: 'Create a New Savings Club',
      step1Title: 'Club Identity & Mode',
      step2Title: 'Currency & Contributions',
      step3Title: 'Rules & Governance',
      clubName: 'Club Name',
      clubNamePlaceholder: 'e.g., Harare Traders Mukando',
      description: 'Purpose & Description',
      descriptionPlaceholder: 'e.g., Monthly savings for wholesale stall stock purchases in Harare.',
      selectMode: 'Choose Savings Structure',
      selectCurrency: 'Designated Club Currency',
      currencyWarning: 'Strict isolation: All contributions and ledgers are locked to this currency. No silent conversion is permitted.',
      contributionAmount: 'Target Contribution Amount',
      contributionPlaceholder: '50.00',
      frequency: 'Contribution Frequency',
      shareOutDate: 'Planned Share-Out Date',
      shareOutDateHelp: 'The date the pooled savings will be divided proportionally among members.',
      earlyExitPenaltyPct: 'Early Exit Penalty (%)',
      earlyExitPenaltyHelp: 'Default is 0%. If set, exiting members forfeit this percentage on the share-out date.',
      submitBtn: 'Found Club & Sign Genesis Record',
      cancelBtn: 'Cancel',
      nextBtn: 'Continue',
      backBtn: 'Back',
      creating: 'Establishing Club Ledger...',
    },
    members: {
      title: 'Members Directory & Roles',
      role: 'Role',
      status: 'Status',
      joined: 'Joined',
      inviteMemberBtn: 'Invite Member',
      manageRole: 'Change Role',
      promoteToTreasurer: 'Appoint as Treasurer',
      promoteToOfficer: 'Appoint as Loss Control Officer',
      makeRegularMember: 'Revert to Member',
      cannotDemoteSoleOrganizer: 'A club must have at least one active Chairman.',
      twoOfficersRequiredNotice: 'Note: Multi-signature approval requires at least two active officers (including Chairman and Loss Control Officer).',
    },
    invites: {
      title: 'Invite Members',
      desc: 'Share this link or short code with trusted group members. They can join using their smartphone.',
      codeLabel: 'Join Code',
      expiresIn: 'Expires in 14 days',
      whatsappShare: 'Share on WhatsApp',
      copyLink: 'Copy Link',
      copied: 'Copied to clipboard!',
      joinTitle: 'Join a Savings Club',
      joinDesc: 'Enter the 6-character code provided by your club Chairman or Treasurer.',
      enterCode: 'Invite Code',
      codePlaceholder: 'e.g. CR-8921',
      verifyCodeBtn: 'Verify Code',
      acceptAndJoinBtn: 'Accept Constitution & Join Club',
      joinSuccess: 'Welcome! You have successfully joined the club.',
      invalidCode: 'Invite code is invalid, expired, or has reached its usage limit.',
      alreadyMember: 'You are already an active member of this club.',
      whatsappMessageTemplate: 'Salibonani / Masikati! You have been invited to join the savings club "{clubName}" on ChiRound.\n\nJoin Code: {code}\nJoin Link: {link}\n\nChiRound never holds members\' money. Smart Savings, Simple Trust.',
    },
    audit: {
      title: 'Tamper-Evident History Log',
      subtitle: 'Cryptographic SHA-256 hash-chained ledger of all club governance actions.',
      hashLabel: 'Block Hash',
      prevHashLabel: 'Parent Hash',
      genesis: 'GENESIS BLOCK',
      verifiedChain: 'Chain Integrity Verified',
      tamperProofNotice: 'Every action is cryptographically signed and immutable. Any alteration breaks the hash chain.',
    },
    auth: {
      signIn: 'Sign In',
      signUp: 'Create Profile',
      phoneLabel: 'Mobile Phone (WhatsApp)',
      phonePlaceholder: '+263 77 123 4567',
      fullNameLabel: 'Full Legal Name',
      fullNamePlaceholder: 'e.g., Farai Moyo',
      languageLabel: 'Preferred Language',
      demoNote: 'Development Mode: Choose any test persona below to inspect their permissions.',
      switchUserHint: 'Switching users instantly updates all role-based views and RLS context.',
      currentActivePersona: 'Current Persona',
    },
    common: {
      save: 'Save',
      cancel: 'Cancel',
      close: 'Close',
      confirm: 'Confirm',
      loading: 'Loading...',
      error: 'An error occurred',
      success: 'Success',
      active: 'Active',
      date: 'Date',
      action: 'Action',
      verified: 'Verified',
    },
  },

  sn: {
    appName: 'ChiRound',
    tagline: 'Kuchengetedza Kwakachenjera. Chivimbo Chakareruka.',
    brandNotice: 'ChiRound haibate kana kutora mari yevanhu. Mari yese inoramba iri mumaoko enhengo dzechikwata mumabhanga nemawallet avo.',
    nav: {
      clubs: 'Zvikwata zveMukando',
      createClub: 'Mukando Mutsva',
      joinClub: 'Pinda muMukando',
      profile: 'Nhoroondo Yangu',
      schema: 'Dhatabhesi neRLS',
      logout: 'Buda',
      switchPersona: 'Chinja Munhu weMuedzo',
      notifications: 'Zviziviso',
    },
    roles: {
      organizer: 'Sachigaro (Chairman)',
      treasurer: 'Muchengeti weHomwe (Treasurer)',
      officer: 'Mukuru weKudzivirira Kurasika kweMari (Loss Control Officer)',
      member: 'Nhengo (Member)',
      organizerDesc: 'Sachigaro anotungamira mukando, anogadza mitemo, uye anokoka nhengo itsva.',
      treasurerDesc: 'Anosimbisa kana kuramba mari yabhadharwa achitarisa humbowo.',
      officerDesc: 'Mukuru anoona nezvekudzivirira kurasika kwemari uye anotendera migove yepoto nemafambisirwo.',
      memberDesc: 'Anonyora mari yaakabhadhara, anoona chiyero chake, uye anovhota.',
    },
    modes: {
      rotating: 'Mukando Wekutenderera (ROSCA)',
      rotatingDesc: 'Mukando wechinyakare: nhengo dzinobvisa mari yakatarwa nguva nenguva vachitambidzana poto. Zvinoda kubvumirana kwevakuru vaviri.',
      partner_held: 'Chama Yekuchengetedza (ASCA)',
      partner_heldDesc: 'Mari inoungana mubhanga (POSB/EcoCash) ichizogovanwa pazuva rakatarwa zvichienderana nezvakabviswa nemumwe nemumwe.',
    },
    frequencies: {
      daily: 'Mazuva ese',
      weekly: 'Vhiki rega rega',
      fortnightly: 'Mavhiki maviri ega ega',
      monthly: 'Mwedzi wega wega',
      custom: 'Nguva Yekuita Mari / Tsika',
    },
    currencies: {
      usd: 'Dhora rekuAmerica (USD $)',
      zig: 'ZiG (Zimbabwe Gold)',
      zar: 'Rand rekuSouth Africa (ZAR R)',
    },
    paymentMethods: {
      ecocash: 'EcoCash (Runhare)',
      onemoney: 'OneMoney (NetOne)',
      innbucks: 'InnBucks (Simbisa)',
      bank_transfer: 'Bhanga (POSB / CBZ / CABS / Stanbic)',
      cash: 'Mari yeMumaoko (Cash)',
      mukuru_diaspora: 'Mukuru / Mari yeKunze (Diaspora)',
      other: 'Imwe Nzira',
    },
    clubs: {
      myClubs: 'Zvikwata Zvangu zveMukando',
      emptyClubs: 'Hapana zvikwata zveMukando zvawanikwa',
      emptyClubsDesc: 'Hausati wapinda mune chero mukando. Vamba mukando mutsva kana kuisa kodhi yekukokwa.',
      createBtn: 'Vamba Mukando Mutsva',
      joinBtn: 'Pinda neKodhi',
      modeLabel: 'Mhando yeMukando',
      currencyLabel: 'Mari yeMukando',
      contributionLabel: 'Mari Inobviswa',
      frequencyLabel: 'Nguva Yekubvisa',
      shareOutDateLabel: 'Zuva reKugovana',
      earlyExitPenalty: 'Chirango cheKubuda Nguva Isati Yakwana',
      membersCount: 'Nhengo',
      statusActive: 'Uri Kushanda',
      detailsBtn: 'Vhura Dashboard yeMukando',
      constitution: 'Mitemo yeMukando',
    },
    finance: {
      totalPot: 'Poto Yese yeMukando',
      confirmedTotal: 'Mari Yakasimbiswa',
      pendingTotal: 'Mari Inomirira Kuongororwa',
      expectedCycle: 'Mari Inotarisirwa Pachikamu',
      recordPaymentBtn: 'Nyora Muripo (Ndiri Kubhadhara)',
      treasurerQueueBtn: 'Ongorora Mari Dzinomirira',
      exchangeRatesBtn: 'Mitengo yeMari neKuchinja',
      statementTab: 'Nhoroondo Yangu',
      ledgerTab: 'Poto neZvikwereti',
      payoutsTab: 'Kutambidzana neZvitenderano',
      myStanding: 'Chimiro Changu Chemari',
      totalContributed: 'Mari Yese Yandakabvisa',
      pendingApproval: 'Inomirira Muchengeti weHomwe',
      arrears: 'Chikwereti Chekusara',
      receipts: 'Mariiiti dzeChitupa',
      viewReceipt: 'Ona Riisiti yeChitupa',
      noPaymentsYet: 'Hapana mari yakambonyorwa mumukando uyu.',
      pendingVerificationNotice: 'Mari haiverengwe mupoto kusvikira muchengeti wehomwe aiongorora nekuisimbisa.',
      twoOfficerRuleNotice: 'Mutemo weVakuru Vaviri: Kugovera mari kunoda kubvumirana kwevakuru vaviri vanoshanda.',
      proportionalShareNotice: 'Formula Yekugovana: Munhu anowana (Mari Yaakabvisa / Mari Yese Yechikwata) × Poto.',
      projectedShare: 'Chikamu Chako Chinotarisirwa',
      rotationCycle: 'Poto Inotenderera',
      currentRecipient: 'Munhu Ari Kupihwa Poto',
      twoOfficerApprovalsRequired: 'Zvinoda Vakuru Vaviri Kuti Zvifambe',
      officerVotesCount: 'Mavhoti eVakuru',
      voteYesBtn: 'Tsigira Kupihwa Mari',
      voteNoBtn: 'Ramba Kupihwa Mari',
      payoutApproved: 'Zvabvumidzwa Kupihwa',
      payoutPending: 'Zvinomirira Mavhoti eVakuru',
      payoutDisbursed: 'Mari Yakapihwa kuNhengo',
      whatsappReminderBtn: 'Tumira Chiyeuchidzo paWhatsApp',
    },
    governance: {
      ballotsTab: 'Mavhoti eNhengo (Ballots)',
      disputesTab: 'Kugadzirisa Kusawirirana',
      fraudTab: 'Yambiro dzeHutsotsi (Fraud Alerts)',
      transparencyTab: 'Chiratidzo cheChokwadi (Transparency)',
      handoverBtn: 'Kugovera Hutungamiri',
      activeBallots: 'Mavhoti Ari Kushanda',
      closedBallots: 'Mavhoti Akapera',
      createBallotBtn: 'Vamba Vhoti Itsva',
      castVoteBtn: 'Vhota Zvino',
      alreadyVoted: 'Wavhota Kare',
      deadline: 'Nguva Yekuvhara Vhoti',
      options: 'Zvisarudzo zveVhoti',
      results: 'Zvakabuda muVhoti',
      votesCount: 'Vanhu Vavhota',
      fileDisputeBtn: 'Pikisa Muripo (Dispute)',
      disputesList: 'Kupikisana Kwezvakabhadharwa',
      noDisputes: 'Hapana kusawirirana. Nhoroondo dzose dzakamira zvakanaka.',
      fraudAlertsTitle: 'Yambiro dzeKudzivirira Hutsotsi',
      fraudAdvisoryNotice: 'Yambiro Chete: Zvinoyambira vakuru nezvekusazvibata kwemareferensi. ChiRound haisiye munhu pasina ongororo.',
      noFraudAlerts: 'Hapana hutsotsi hwakaonekwa. Zvose zviri kufamba zvakanaka.',
      exportCsvBtn: 'Dhaunirodha CSV yeMari',
      whatsappSummaryBtn: 'Kopa Chidimbu cheWhatsApp',
      printReportBtn: 'Dhinda / Chengetedza Report',
      notificationsTitle: 'Zviziviso zvemuApp',
      markAllRead: 'Zvikwirei Zvese Semaziviso',
      noNotifications: 'Wapedza zvese! Hapana zvitsva zvasara.',
      transparencyTitle: 'Report reChokwadi reMukando',
      transparencySubtitle: 'Chinyorwa chinoonekwa nenhengo dzose dzechikwata pasina kuvanzika.',
      verifiedReceiptsCount: 'Mariiiti Dzakasimbiswa',
    },
    trustScore: {
      title: 'Chiyero cheChivimbo cheChiRound (Trust Score)',
      subtitle: 'Chiratidzo chekushanda zvakavimbika kwemukando — hachisi chikwereti kana vimbiso yemari.',
      overallRating: 'Kuvimbika kweMukando',
      viewBreakdownBtn: 'Ona Tsanangudzo yeChiyero',
      pillarConsistency: 'Kubhadhara Zvinofambirana',
      pillarDisputes: 'Kugadzirisa Kupikisana',
      pillarRecords: 'Kuzadziswa kweZvinyorwa zveMari',
      pillarReporting: 'Kukurumidza Kupira Mishumo',
      pillarGovernance: 'Kutevedzera Mitemo yeMukando',
      irregularIncomeGuaranteeTitle: 'Dziviriro yeMari Isina Nguva Yakatarwa',
      irregularIncomeGuaranteeDesc: 'Chiyero ichi hachirange nhengo dzinowana mari panguva dzakasiyana; mari shoma-shoma inoverengwa zvakanaka.',
      nonCreditRatingTitle: 'Hachisi Chiyero cheChikwereti Kana Vimbiso yeMari',
      nonCreditRatingDesc: 'Chiyero ichi chinoratidza pachena mafambisirwo ebhuku remukando nemitemo chete. Chinoverengwa chega uye hapana mukuru anogona kuchishandura.',
      deterministicBadge: 'Chiyero Chinoverengwa Chega (Hachishandurwi)',
      recommendationsTitle: 'Mazano eKuvandudza Chokwadi',
      shareScoreBtn: 'Kopa Chidimbu cheChiyero',
      copiedLabel: 'Zvakopwa',
    },
    level4: {
      heroBadge: 'Zimbabwe Intelligence Engine · Mari dzeUSD neZiG/ZWG Dzakaparadzaniswa · Kushanda Offline',
      heroSummary: 'ChiRound inonyora mipiro, inosimbisa humbowo hwemari, uye inochengetedza mutemo wevakuru vaviri kuMukando (ROSCA) neASCA. Mari inoramba iri mumabhanga enhengo.',
      inspectSqlBtn: 'Ona PostgreSQL RLS',
      mobileClubs: 'Zvikwata',
      mobileNew: 'Mutsva',
      mobileJoin: 'Pinda',
      mobilePersona: 'Munhu',
      mobileSql: 'SQL',
      currencyLedgersTitle: 'Mabhuku eMari Dzakaparadzaniswa',
      currencyIsolationNotice: 'Kusiyaniswa kweMari: Mari dzeUSD, Zimbabwe Gold (ZiG/ZWG), neZAR dzinochengetwa mumabhuku akaparadzana uye hadzisanganiswe kana kushandurwa chinyararire.',
      allCurrencies: 'Mabhuku Ose',
      exportCurrencyCsv: 'Dhaunirodha CSV',
      usdLedgerName: 'Bhuku reUS Dollar (USD)',
      zigLedgerName: 'Bhuku reZimbabwe Gold (ZiG / ZWG)',
      zarLedgerName: 'Bhuku reRand (ZAR)',
      overdueMembers: 'Nhengo Dzanonoka',
      clubsCountLabel: 'Zvikwata Zvinoshanda',
      onlineLabel: 'Pane Internet · Zvichitumira',
      offlineLabel: 'Hapana Internet (Offline) · Zvakachengetwa',
      simulateOfflineBtn: 'Edza Offline Mode',
      goOnlineBtn: 'Dzokera Online',
      queuedLabel: 'Zvakachengetwa Zvichamirira Sync',
      syncNowBtn: 'Tumira Zvakachengetwa (Sync)',
      syncingLabel: 'Kutuma zvakachengetwa...',
      syncResultNotice: 'Zvasvika zvakachengeteka pasina kupindana kaviri. Mari inoramba ichimirira kusimbiswa naMuchengeti weHomwe.',
      queuedOfflineSaved: 'Zvakachengetwa muOffline Queue zvakachengeteka. Zvichatumirwa internet yadzoka.',
      installAppBtn: 'Isa App paFoni',
      installIosBtn: 'Isa pa iOS',
      remindersBtn: 'Zviyeuchidzo & Nguva',
      remindersTitle: 'Nguva dzeKubhadhara & Zviyeuchidzo',
      remindersSubtitle: 'Ronga zviyeuchidzo zvemazuva, tarisa vakanonoka zvine rukudzo, uye shandura chikamu chemari.',
      remindersEnabled: 'Batidza Zviyeuchidzo zveMipiro',
      daysBeforeDue: 'Mazuva Pamberi peZuva reKubhadhara',
      notifyOverdue: 'Ratidza Nguva Yakapfuura (Pasina Chirango)',
      reminderCadence: 'Kuwanda kweZviyeuchidzo',
      customMessage: 'Shoko reChiyeuchidzo',
      saveRemindersBtn: 'Chengetedza Mitemo yeZviyeuchidzo',
      sendRemindersNowBtn: 'Tumira Zviyeuchidzo Izvozvi',
      scheduleConfigTitle: 'Chinjo yeMari Inobviswa & Nguva',
      updateScheduleBtn: 'Shandura Mitemo yeMuripo',
      statusOnTrack: 'Zvakanaka',
      statusPartialProgress: 'Ari Kubhadhara Zvishoma (Akachengetedzwa)',
      statusDueSoon: 'Nguva Yava Pedyo',
      statusOverdue: 'Nguva Yakapfuura',
      nextDueDate: 'Zuva Rinotevera',
      irregularIncomeProtectedTag: 'Mari shoma inotendwa',
    },
    paymentModal: {
      title: 'Nyora Humbowo hweMuripo (Ndiri Kubhadhara)',
      amountLabel: 'Mari Yaunobvisa',
      amountHelp: 'Unogona kubvisa mari shoma, yakazara, kana kudarika.',
      methodLabel: 'Nzira Yawabhadhara Nayo',
      referenceLabel: 'Kodhi yeMuripo (Reference Code)',
      referencePlaceholder: 'Semuenzaniso: MP260114.1209.A10284 kana Nhamba yeCash',
      referenceHelp: 'Kodhi iyi inofanira kunge yakasiyana nedzimwe kudzivirira kubiridzira.',
      dateLabel: 'Zuva Rawabhadhara',
      notesLabel: 'Tsanangudzo / Mashoko Ekuwedzera',
      notesPlaceholder: 'Semuenzaniso: Ndabhadhara paEcoCash kuMbare musika.',
      submitClaimBtn: 'Tumira Muripo Kuti Usimbiswe',
      submitting: 'Kunyora neKusaina...',
      success: 'Muripo wanyorwa! Muchengeti wehomwe achausimbisa.',
      duplicateRefError: 'Kodhi yemuripo iyi yakatonyorwa kare mumukando uyu.',
    },
    treasurerModal: {
      title: 'Basa reMuchengeti weHomwe',
      subtitle: 'Ongorora mari dzabhadharwa nenhengo. Ukasimbisa mari, inowedzerwa pachikwereti ichisainwa muHistory Log.',
      emptyQueue: 'Basa rese rapera! Hapana mari dzakamirira kuongororwa izvozvi.',
      confirmBtn: 'Simbisa Muripo',
      rejectBtn: 'Ramba Muripo',
      confirmSuccess: 'Muripo wasimbiswa uyezve wanyorwa mubhuku remukando.',
      rejectReasonPrompt: 'Chikonzero cheKuramba Muripo',
      rejectionReasonPlaceholder: 'Semuenzaniso: Kodhi yemuripo haisi kuoneka mubhanga kana kuti mari haina kukwana.',
      rejectSubmitBtn: 'Ramba Muripo',
    },
    receiptModal: {
      title: 'Riisiti yeChitupa yeChiRound',
      receiptNo: 'Nhamba yeRiisiti',
      paidBy: 'Zita reNhengo',
      club: 'Zita reMukando',
      amount: 'Mari Yakabviswa',
      method: 'Nzira Yekubhadhara',
      reference: 'Kodhi yeHumbowo',
      date: 'Zuva reKubhadhara',
      status: 'Chimiro cheMuripo',
      verifiedBy: 'Yakasimbiswa naMuchengeti',
      sha256Seal: 'Chitupa cheSHA-256 Chisingadzimiki',
      shareWhatsApp: 'Tumira Riisiti paWhatsApp',
      close: 'Vhara Riisiti',
      nonCustodialDisclaimer: 'ChiRound haibate mari. Riisiti iyi inosimbisa kuti nhengo yabhadhara zvakanaka.',
    },
    createModal: {
      title: 'Vamba Mukando Mutsva',
      step1Title: 'Zita reMukando neMhando',
      step2Title: 'Mari Inoshandiswa neKukura Kwayo',
      step3Title: 'Mitemo neHutungamiri',
      clubName: 'Zita reMukando',
      clubNamePlaceholder: 'Semuenzaniso: Harare Traders Mukando',
      description: 'Donzvo neTsanangudzo',
      descriptionPlaceholder: 'Semuenzaniso: Kuchengetedza mari yekutenga nhumbi dzechitoro kuMbare.',
      selectMode: 'Sarudza Mhando yeMukando',
      selectCurrency: 'Mari Inobviswa Muchikwata',
      currencyWarning: 'Mitemo yakasimba: Mari iyi haikwanise kusanganiswa kana kushandurwa chinyararire kune imwe mari.',
      contributionAmount: 'Chikamu cheMari Inobviswa',
      contributionPlaceholder: '50.00',
      frequency: 'Kupota Uchibvisa Mari',
      shareOutDate: 'Zuva Rakatarwa reKugovana',
      shareOutDateHelp: 'Zuva richagovanwa mari yakachengetedzwa maererano nezvakabviswa nemunhu mumwe nemumwe.',
      earlyExitPenaltyPct: 'Chirango cheKusiya Mukando (%)',
      earlyExitPenaltyHelp: 'Kutanga kuri pa0%. Munhu anobuda anozopiwa mari yake pazuva rekugovana yabviswa muzana iyi.',
      submitBtn: 'Gedza Mukando neKunyora Chinyorwa Chekutanga',
      cancelBtn: 'Kanzura',
      nextBtn: 'Enderera Mberi',
      backBtn: 'Dzokera Shure',
      creating: 'Kugadzira Mukando...',
    },
    members: {
      title: 'Nhengo neMabasa Adzo',
      role: 'Basa',
      status: 'Chimiro',
      joined: 'Akabatana Rini',
      inviteMemberBtn: 'Koka Nhengo Itsva',
      manageRole: 'Chinja Basa',
      promoteToTreasurer: 'Gidza kuva Muchengeti weHomwe',
      promoteToOfficer: 'Gidza kuva Mukuru weKudzivirira Kurasika (Loss Control)',
      makeRegularMember: 'Mudzose kuva Nhengo',
      cannotDemoteSoleOrganizer: 'Mukando unofanirwa kuve nasachigaro anoshanda.',
      twoOfficersRequiredNotice: 'Cherechedzo: Zvibvumirano zvinoda vakuru vaviri vanoshanda (kusanganisira Sachigaro neMukuru weKudzivirira Kurasika).',
    },
    invites: {
      title: 'Koka Nhengo',
      desc: 'Govera link iyi kana kodhi iyi kune nhengo dzakavimbika dzinoda kubatana neMukando.',
      codeLabel: 'Kodhi Yekupinda',
      expiresIn: 'Inopera mumazuva gumi nemana',
      whatsappShare: 'Govera paWhatsApp',
      copyLink: 'Kopa Link',
      copied: 'Yatorwa muClipboard!',
      joinTitle: 'Pinda muMukando',
      joinDesc: 'Isa kodhi yemabhii matanhatu yawapihwa nasachigaro kana muchengeti wehomwe.',
      enterCode: 'Kodhi Yekukokwa',
      codePlaceholder: 'e.g. CR-8921',
      verifyCodeBtn: 'Ongorora Kodhi',
      acceptAndJoinBtn: 'Bvuma Mitemo neKupinda muMukando',
      joinSuccess: 'Tikugashirei! Wapinda muMukando zvakanaka.',
      invalidCode: 'Kodhi iyi haisi kushanda, yapera nguva, kana yapedza vanhu.',
      alreadyMember: 'Iwe watova nhengo inoshanda mumukando uyu.',
      whatsappMessageTemplate: 'Masikati / Salibonani! Wakokwa kuti upinde mumukando we "{clubName}" paChiRound.\n\nKodhi Yekupinda: {code}\nLink Yekupinda: {link}\n\nChiRound haibate mari yevanhu. Kuchengetedza Kwakachenjera, Chivimbo Chakareruka.',
    },
    audit: {
      title: 'Chinyorwa Chisina Kubirwa (History Log)',
      subtitle: 'Humbowo hweSHA-256 hunoratidza zvose zvakaitwa muMukando usingagoni kushandurwa kana kudzimirwa.',
      hashLabel: 'Hash yeChirongwa',
      prevHashLabel: 'Hash Yekumashure',
      genesis: 'CHINYORWA CHEKUTANGA (GENESIS)',
      verifiedChain: 'Cheni Yechokwadi Yakasimbiswa',
      tamperProofNotice: 'Zviito zvese zvakasainwa zvakadzama. Kana mumwe munhu akaedza kushandura, nhevedzano yese inoputsika.',
    },
    auth: {
      signIn: 'Pinda',
      signUp: 'Gadzira Nhoroondo',
      phoneLabel: 'Nhamba yeRunhare (WhatsApp)',
      phonePlaceholder: '+263 77 123 4567',
      fullNameLabel: 'Zita Rizere rePamutemo',
      fullNamePlaceholder: 'Semuenzaniso: Farai Moyo',
      languageLabel: 'Mutauro Waunoda',
      demoNote: 'Muedzo weVagadziri: Sarudza munhu pazasi kuti uone masimba aanawo.',
      switchUserHint: 'Kushandura munhu kunochinja ruzivo rwose rwemaonero zvichienderana nebasa rake.',
      currentActivePersona: 'Munhu Ari Kushanda Izvozvi',
    },
    common: {
      save: 'Chengetedza',
      cancel: 'Kanzura',
      close: 'Vhara',
      confirm: 'Tsigira',
      loading: 'Zvichiri kuuya...',
      error: 'Pane chakanganisika',
      success: 'Zvabudirira',
      active: 'Uri kushanda',
      date: 'Zuva',
      action: 'Chiito',
      verified: 'Zvasimbiswa',
    },
  },

  nd: {
    appName: 'ChiRound',
    tagline: 'Ukulondoloza Okuhlakaniphileyo. Ukuthembana Okulula.',
    brandNotice: 'I-ChiRound ayiphathi, ayilondolozi njalo ayitshintshi imali yamalunga. Imali yonke ihlala kumabhanga lezikhwama zenu ngqo.',
    nav: {
      clubs: 'Iziphala Zokulondoloza',
      createClub: 'Isiphala Esitsha',
      joinClub: 'Ngena Esiphaleni',
      profile: 'Iphrofayili Yami',
      schema: 'I-Database le-RLS',
      logout: 'Phuma',
      switchPersona: 'Tshintsha Umuntu Wokuhlola',
      notifications: 'Izaziso',
    },
    roles: {
      organizer: 'Usihlalo (Chairman)',
      treasurer: 'Umgcini-mali (Treasurer)',
      officer: 'Isiphathamandla Sokuvikela Ukulahleka Kwemali (Loss Control Officer)',
      member: 'Ilunga (Member)',
      organizerDesc: 'NguSihlalo weqembu, ubeka iziqondiso, aphinde anikeze isimemo.',
      treasurerDesc: 'Uqinisekisa kumbe ukwala imali ebhadelweyo elandela ubufakazi.',
      officerDesc: 'Isiphathamandla esivikela ukulahleka kwemali njalo esivumela ukukhutshwa kwemali lezinguquko.',
      memberDesc: 'Ubhala imali ayibhadalileyo, abone isilinganiso sakhe njalo avote.',
    },
    modes: {
      rotating: 'Ukuholisa Ngokujikeleza (ROSCA)',
      rotatingDesc: 'Isiphala somjikelezo: amalunga anikela imali ehleliweyo ngezikhathi ezithile athathe ithuba lokuthola imbiza. Kudinga ukugunyazwa ziziphathamandla ezimbili.',
      partner_held: 'Inhlanganiso Yokulondoloza (ASCA)',
      partner_heldDesc: 'Imali ebuthelelwa ebhange leqembu (POSB/EcoCash). Ihlukaniswa ngelanga elinqunyiweyo kuye ngokufakwe ngulowo lalowo.',
    },
    frequencies: {
      daily: 'Nsuku zonke',
      weekly: 'Maviki onke',
      fortnightly: 'Maviki amabili',
      monthly: 'Nyanga zonke',
      custom: 'Ngesikhathi Senzuzo / Ngokuvumelana',
    },
    currencies: {
      usd: 'Idola laseMelika (USD $)',
      zig: 'ZiG (Zimbabwe Gold)',
      zar: 'IRandi yaseMzansi (ZAR R)',
    },
    paymentMethods: {
      ecocash: 'EcoCash (Umakhalekhukhwini)',
      onemoney: 'OneMoney (NetOne)',
      innbucks: 'InnBucks (Simbisa)',
      bank_transfer: 'Ibhange (POSB / CBZ / CABS / Stanbic)',
      cash: 'Imali Esandleni (Cash)',
      mukuru_diaspora: 'Mukuru / Imali Yaphetsheya (Diaspora)',
      other: 'Enye Indlela',
    },
    clubs: {
      myClubs: 'Iziphala Zami',
      emptyClubs: 'Akula ziphala ezitholakeleyo',
      emptyClubsDesc: 'Awukangeni kuso sonke isiphala sokulondoloza. Qala isiphala esitsha loba ufake ikhodi yesimemo.',
      createBtn: 'Qala Isiphala Esitsha',
      joinBtn: 'Ngena ngeKhodi',
      modeLabel: 'Uhlobo Lwesiphala',
      currencyLabel: 'Imali Yesiphala',
      contributionLabel: 'Imali Ekhutshwayo',
      frequencyLabel: 'Isikhathi Sokukhupha',
      shareOutDateLabel: 'Ilanga Lokuhlukaniselana',
      earlyExitPenalty: 'Inhlawulo Yokuhamba Phambili',
      membersCount: 'Amalunga',
      statusActive: 'Kuyasebenza',
      detailsBtn: 'Vula Ideshibhodi Yesiphala',
      constitution: 'Isisekelo Nemithetho Yesiphala',
    },
    finance: {
      totalPot: 'Imbiza Yonke Yesiphala',
      confirmedTotal: 'Imali Eqinisekisiweyo',
      pendingTotal: 'Imali Esamileyo',
      expectedCycle: 'Imali Ekhangelweyo',
      recordPaymentBtn: 'Bhalisa Imali (Ngibhadalile)',
      treasurerQueueBtn: 'Hlola Izicelo Zemali',
      exchangeRatesBtn: 'Amanani Okutshintshisana Kwemali',
      statementTab: 'Incwadi Yami',
      ledgerTab: 'Imbiza Lezilinganiso',
      payoutsTab: 'Ukuholisa Lezimvume',
      myStanding: 'Isimo Sami Semali',
      totalContributed: 'Imali Yonke Engiyikhiphileyo',
      pendingApproval: 'Kusalindwe Umgcini-mali',
      arrears: 'Isikwelede Esiselelo',
      receipts: 'Amarisidi Edijithali',
      viewReceipt: 'Bona Irisidi Yedijithali',
      noPaymentsYet: 'Akukabi lamali ebhaliweyo kulesi siphala.',
      pendingVerificationNotice: 'Imali ayibalwa embizeni kuze kube ngulapho umgcini-mali eyihlola njalo eyiqinisekisa.',
      twoOfficerRuleNotice: 'Umtsetfo Weziphathamandla Ezimbili: Ukukhutshwa kwemali kudinga ukuvunywa ziziphathamandla ezimbili ezisebenzayo.',
      proportionalShareNotice: 'Ifomula Yokuhlukaniselana: Ilunga lithola (Imali Elayikhiphayo / Imali Yonke Yesiphala) × Imbiza.',
      projectedShare: 'Imali Ozayithola Ekhangelweyo',
      rotationCycle: 'Umjikelezo Wokuholisa',
      currentRecipient: 'Ilunga Elijonge Ukuholiswa',
      twoOfficerApprovalsRequired: 'Kudinga Ukuvuma Kweziphathamandla Ezimbili',
      officerVotesCount: 'Amavoti Eziphathamandla',
      voteYesBtn: 'Vumela Ukuholiswa (Ivoti)',
      voteNoBtn: 'Ala Ukuholiswa',
      payoutApproved: 'Kuvunyelwe Ukukhutshwa',
      payoutPending: 'Kusalindwe Amavoti',
      payoutDisbursed: 'Kukhutshiwe Kwalungiselelwa Ilunga',
      whatsappReminderBtn: 'Thumela Isikhumbuzo ku-WhatsApp',
    },
    governance: {
      ballotsTab: 'Amavoti eNhlanganiso',
      disputesTab: 'Ukulungisa Ukuxabana',
      fraudTab: 'Izixwayiso Zokungathembeki',
      transparencyTab: 'Ideshibhodi Yokucaca',
      handoverBtn: 'Ukudlulisela Ubukhokheli',
      activeBallots: 'Amavoti Asebenzayo',
      closedBallots: 'Amavoti Asevaliwe',
      createBallotBtn: 'Qala Ivoti Elitsha',
      castVoteBtn: 'Faka Ivoti Lami',
      alreadyVoted: 'Usuvotile Kakade',
      deadline: 'Isikhathi Sokuvotela',
      options: 'Izikhetho ZeVoti',
      results: 'Imiphumela YeVoti',
      votesCount: 'Amavoti Asekufakiwe',
      fileDisputeBtn: 'Phakamisa Isikhalazo',
      disputesList: 'Izikhalazo Zesiphala',
      noDisputes: 'Akula zikhalazo. Konke kuhamba ngendlela efaneleyo.',
      fraudAlertsTitle: 'Izixwayiso Zokungathembeki (Advisory)',
      fraudAdvisoryNotice: 'Izixwayiso Zokuxwayisa Kuphela: Zitshela iziphathamandla ngemikhuba engavamanga.',
      noFraudAlerts: 'Akukho mikhuba emibi ebonakeleyo.',
      exportCsvBtn: 'Kopa i-CSV YeMali',
      whatsappSummaryBtn: 'Kopa Chidimbu ku-WhatsApp',
      printReportBtn: 'Dhinda Umbiko',
      notificationsTitle: 'Izaziso',
      markAllRead: 'Maka zonke njengezifundiweyo',
      noNotifications: 'Akula zaziso ezintsha.',
      transparencyTitle: 'Umbiko Wokucaca Kwemali',
      transparencySubtitle: 'Umbiko ogcweleyo obonwa yiwo wonke amalunga esiphala.',
      verifiedReceiptsCount: 'Amarisidi Aqinisekisiweyo',
    },
    trustScore: {
      title: 'Isilinganiso Sokuthembeka seChiRound (Trust Score)',
      subtitle: 'Isiboniso sokusebenza okuthembekileyo kwesiphala — ayisikho ukulinganisa isikwelede kumbe isiqinisekiso semali.',
      overallRating: 'Ukuthembeka Kokusebenza Kwesiphala',
      viewBreakdownBtn: 'Bona Incazelo Yesilinganiso',
      pillarConsistency: 'Ukubhadala Okuhlelekileyo',
      pillarDisputes: 'Ukulungiswa Kwezikhalazo',
      pillarRecords: 'Ukuphelela Kwezincwadi Zemali',
      pillarReporting: 'Ukubika Ngesikhathi',
      pillarGovernance: 'Ukulandela Imithetho Yesiphala',
      irregularIncomeGuaranteeTitle: 'Ukuvikelwa Kwamalunga Alengeniso Engaguqukiyo',
      irregularIncomeGuaranteeDesc: 'Ayijezisi amalunga athola imali ngezikhathi ezingafaniyo; ukubhadala kancane kancane kuyamukelwa.',
      nonCreditRatingTitle: 'Ayisikho Ukulinganisa Isikwelede Kumbe Isiqinisekiso Semali',
      nonCreditRatingDesc: 'Lesi silinganiso sibonisa ukucaca kwencwadi yesiphala lokubusa kuphela. Sibalwa ngokuzenzakalelayo njalo akukho mkhokheli ongakuntshintsha.',
      deterministicBadge: 'Isilinganiso Esibalwa Ngokuzenzakalelayo (Asitshintshwa)',
      recommendationsTitle: 'Izeluleko Zokuthuthukisa Ukucaca',
      shareScoreBtn: 'Kopa Umbiko Wesilinganiso',
      copiedLabel: 'Kukotshiwe',
    },
    level4: {
      heroBadge: 'Zimbabwe Intelligence Engine · I-USD le-ZiG/ZWG Zihlukanisiwe · Ukusebenza Offline',
      heroSummary: 'I-ChiRound ibhala iminikelo, ihlola ubufakazi bokubhadala, njalo iqondisa ukulawulwa ziziphathamandla ezimbili kuMukando (ROSCA) le-ASCA. Imali ihlala emabhanga amalunga.',
      inspectSqlBtn: 'Hlola i-PostgreSQL RLS',
      mobileClubs: 'Iziphala',
      mobileNew: 'Esitsha',
      mobileJoin: 'Ngena',
      mobilePersona: 'Umuntu',
      mobileSql: 'SQL',
      currencyLedgersTitle: 'Izincwadi Zemali Ezihlukanisiweyo',
      currencyIsolationNotice: 'Ukwehlukaniswa Kwemali: I-USD, i-Zimbabwe Gold (ZiG/ZWG), le-ZAR zigcinwa ezincwadini ezahlukeneyo njalo azixubaniswa kumbe zitshintshwe ngokuthula.',
      allCurrencies: 'Zonke Izincwadi',
      exportCurrencyCsv: 'Kopa i-CSV',
      usdLedgerName: 'Incwadi ye-US Dollar (USD)',
      zigLedgerName: 'Incwadi ye-Zimbabwe Gold (ZiG / ZWG)',
      zarLedgerName: 'Incwadi ye-South African Rand (ZAR)',
      overdueMembers: 'Amalunga Adlulileyo',
      clubsCountLabel: 'Iziphala Ezisebenzayo',
      onlineLabel: 'Ku-Online · Kuyavumelanisa',
      offlineLabel: 'Ku-Offline · Kugciniwe Ecingweni',
      simulateOfflineBtn: 'Hlola i-Offline Mode',
      goOnlineBtn: 'Buyela ku-Online',
      queuedLabel: 'Okugcinwe ku-Offline Queue',
      syncNowBtn: 'Vumelanisa Khathesi (Sync)',
      syncingLabel: 'Kuyavumelaniswa...',
      syncResultNotice: 'Kuvumelanisiwe ngokuphepha kungabi lokuphindaphindeka. Izicelo zilindele ukuqinisekiswa ngumgcini-mali.',
      queuedOfflineSaved: 'Kugciniwe ku-offline queue ngokuvikeleka. Kuzathunyelwa nxa i-internet ibuya.',
      installAppBtn: 'Faka i-App Ecingweni',
      installIosBtn: 'Faka ku-iOS',
      remindersBtn: 'Izikhumbuzo & Isikhathi',
      remindersTitle: 'Uhlelo Lokulondoloza leZikhumbuzo',
      remindersSubtitle: 'Lungisa izikhumbuzo zamalanga, bona abaphuzileyo ngomusa, njalo utshintshe inani lemali.',
      remindersEnabled: 'Vula Izikhumbuzo Zemali',
      daysBeforeDue: 'Amalanga Phambi Kwelanga Lokubhadala',
      notifyOverdue: 'Tshengisa Okudlulileyo (Akula Sijeziso)',
      reminderCadence: 'Ukuphinda Kwezikhumbuzo',
      customMessage: 'Umbiko Wesikhumbuzo',
      saveRemindersBtn: 'Londoloza Imithetho Yezikhumbuzo',
      sendRemindersNowBtn: 'Thumela Izikhumbuzo Khathesi',
      scheduleConfigTitle: 'Inani Lemali & Isikhathi Sokubhadala',
      updateScheduleBtn: 'Tshintsha Imithetho Yemali',
      statusOnTrack: 'Kuhamba Kahle',
      statusPartialProgress: 'Kubhadalwe Ingxenye (Kuvikelekile)',
      statusDueSoon: 'Isikhathi Sesiseduze',
      statusOverdue: 'Isikhathi Sidlulile',
      nextDueDate: 'Ilanga Elilandelayo',
      irregularIncomeProtectedTag: 'Imali encane iyamukelwa',
    },
    paymentModal: {
      title: 'Bhalisa Ubufakazi Bokubhadala (Ngibhadalile)',
      amountLabel: 'Imali Oyibhadalileyo',
      amountHelp: 'Ungabhala imali egcweleyo, ingxenye, kumbe ewedlulileyo.',
      methodLabel: 'Indlela Obhadele Ngayo',
      referenceLabel: 'Inombolo Yobufakazi (Reference Code)',
      referencePlaceholder: 'Isibonelo: MP260114.1209.A10284 kumbe Inombolo yeCash',
      referenceHelp: 'Kumele yehluke ukuze kungabi lokuphindaphindeka kwemali.',
      dateLabel: 'Ilanga Lokubhadala',
      notesLabel: 'Incazelo / Amanye Amazwi',
      notesPlaceholder: 'Isibonelo: Ngibhadele nge-EcoCash emakethe.',
      submitClaimBtn: 'Thumela Ubufakazi Bohlolwe',
      submitting: 'Kuyabhalwa...',
      success: 'Imali ibhaliwe! Umgcini-mali uzayihlola masinya.',
      duplicateRefError: 'Le nombolo yobufakazi isike yabhalwa kakade kulesi siphala.',
    },
    treasurerModal: {
      title: 'Uhlu Lomgcini-mali Lokuhlola',
      subtitle: 'Hlola izicelo zokubhadala zamalunga. Nxa uqinisekisa, imali iyabalwa embizeni isayinwe ku-History Log.',
      emptyQueue: 'Konke sekwenziwe! Akula zicelo ezisalindele ukuhlolwa.',
      confirmBtn: 'Qinisekisa Imali',
      rejectBtn: 'Ala Imali',
      confirmSuccess: 'Imali iqinisekisiwe yabhalwa encwadini yesiphala.',
      rejectReasonPrompt: 'Isizatho Sokwala Imali',
      rejectionReasonPlaceholder: 'Isibonelo: Inombolo yobufakazi ayitholakali ebhange kumbe imali ayiphelelanga.',
      rejectSubmitBtn: 'Ala Imali',
    },
    receiptModal: {
      title: 'Irisidi Yedijithali ye-ChiRound',
      receiptNo: 'Inombolo Yerisidi',
      paidBy: 'Ibizo Lelunga',
      club: 'Ibizo Lesiphala',
      amount: 'Imali Ebhadelweyo',
      method: 'Indlela Yokubhadala',
      reference: 'Inombolo Yobufakazi',
      date: 'Ilanga Lokubhadala',
      status: 'Isimo Semali',
      verifiedBy: 'Iqinisekiswe NguMgcini-mali',
      sha256Seal: 'Isitembu se-SHA-256 Ezingatshintshiyo',
      shareWhatsApp: 'Nika Irisidi nge-WhatsApp',
      close: 'Vala Irisidi',
      nonCustodialDisclaimer: 'I-ChiRound ayiphathi imali. Leli risidi liqinisekisa ukuthi imali yabhadhalwa ngqo.',
    },
    createModal: {
      title: 'Qala Isiphala Esitsha',
      step1Title: 'Ibizo Lesiphala loHlobo',
      step2Title: 'Imali Esetshenziswayo Lezikhathi',
      step3Title: 'Imithetho Lokubuswa',
      clubName: 'Ibizo Lesiphala',
      clubNamePlaceholder: 'Isibonelo: Bulawayo Traders Isiphala',
      description: 'Inhloso lencazelo',
      descriptionPlaceholder: 'Isibonelo: Ukulondoloza imali yokuthenga izitoko zentengiso eBulawayo.',
      selectMode: 'Khetha Uhlelo Lokulondoloza',
      selectCurrency: 'Imali Yesiphala Ebanjiweyo',
      currencyWarning: 'Imithetho eqinileyo: Imali le ayixubani njalo ayitshintshwa ngokuthula kwenye imali.',
      contributionAmount: 'Inani Lemali Ekhutshwayo',
      contributionPlaceholder: '50.00',
      frequency: 'Ukukhutshwa Kwemali',
      shareOutDate: 'Ilanga Lokuhlukaniselana Elinqunyiweyo',
      shareOutDateHelp: 'Ilanga lapho imali ebuthelelweyo ezahlukaniselwa amalunga ngokufakwe ngumuntu ngamunye.',
      earlyExitPenaltyPct: 'Inhlawulo Yokuhamba Masinya (%)',
      earlyExitPenaltyHelp: 'Iqala ku-0%. Nxa ilunga lihamba lithola imali yalo ngelanga lokuhlukaniselana isuswe leli phesenti.',
      submitBtn: 'Qala Isiphala Ubhale Isigaba Sokuqala',
      cancelBtn: 'Cima',
      nextBtn: 'Qhubeka',
      backBtn: 'Emuva',
      creating: 'Kuvulwa Isiphala...',
    },
    members: {
      title: 'Uhlu Lwamalunga Lomsebenzi',
      role: 'Umsebenzi',
      status: 'Isimo',
      joined: 'Ujoyine Nini',
      inviteMemberBtn: 'Biza Ilunga Elitsha',
      manageRole: 'Tshintsha Umsebenzi',
      promoteToTreasurer: 'Beka Abe NguMgcini-mali',
      promoteToOfficer: 'Beka Abe Yisiphathamandla Sokuvikela Ukulahleka (Loss Control)',
      makeRegularMember: 'Mbuyisele Ekubeni Lilunga',
      cannotDemoteSoleOrganizer: 'Isiphala kumele sibe loSihlalo osebenzayo.',
      twoOfficersRequiredNotice: 'Qaphela: Ukuvumelana kudinga iziphathamandla ezimbili ezisebenzayo (kuhlanganisa loSihlalo leSiphathamandla Sokuvikela).',
    },
    invites: {
      title: 'Biza Amalunga',
      desc: 'Nika leli khonkco loba ikhodi kubantu obathembayo ukuze bangene esiphaleni besebenzisa amaselula abo.',
      codeLabel: 'Ikhodi Yokungena',
      expiresIn: 'Iphela ngemva kwensuku ezingu-14',
      whatsappShare: 'Nika nge-WhatsApp',
      copyLink: 'Kopa Ikhonkco',
      copied: 'Kukotshiwe!',
      joinTitle: 'Ngena Esiphaleni',
      joinDesc: 'Faka ikhodi elamabala ayisithupha oyinikwe nguSihlalo kumbe umgcini-mali.',
      enterCode: 'Ikhodi Yesimemo',
      codePlaceholder: 'e.g. CR-8921',
      verifyCodeBtn: 'Hlola Ikhodi',
      acceptAndJoinBtn: 'Vuma Imithetho Ungene Esiphaleni',
      joinSuccess: 'Siyakwamukela! Ungene esiphaleni ngempumelelo.',
      invalidCode: 'Ikhodi le ayisebenzi, yisikhathi esedluleyo kumbe isiqediwe.',
      alreadyMember: 'Usulilunga lalesi siphala kakade.',
      whatsappMessageTemplate: 'Salibonani / Masikati! Umenywe ukuba ujoyine isiphala se "{clubName}" ku-ChiRound.\n\nIkhodi Yokungena: {code}\nIkhonkco: {link}\n\nI-ChiRound ayiphathi imali yamalunga. Ukulondoloza Okuhlakaniphileyo, Ukuthembana Okulula.',
    },
    audit: {
      title: 'Ilog Yezigaba Engatshintshelwa (History Log)',
      subtitle: 'Ubufakazi be-SHA-256 obuphawula yonke imisebenzi eyenziweyo engasoze icinywe kumbe itshintshwe.',
      hashLabel: 'I-Hash Yesigaba',
      prevHashLabel: 'I-Hash Eyandulelayo',
      genesis: 'ISIGABA SOKUQALA (GENESIS)',
      verifiedChain: 'Uchungechunge Luqinisekisiwe',
      tamperProofNotice: 'Konke kuphawulwe ngokucacileyo. Nxa kukhona otshintsha into eyodwa, uchungechunge luyaphuka.',
    },
    auth: {
      signIn: 'Ngena',
      signUp: 'Bhalisa Iphrofayili',
      phoneLabel: 'Inombolo Yomakhalekhukhwini (WhatsApp)',
      phonePlaceholder: '+263 77 123 4567',
      fullNameLabel: 'Ibizo Elipheleleyo Lasemthethweni',
      fullNamePlaceholder: 'Isibonelo: Farai Moyo',
      languageLabel: 'Ulimi Olukhethayo',
      demoNote: 'Uhlelo Lokuhlola: Khetha omunye wabantu abangezansi ukuze ubone amandla alo ngamunye.',
      switchUserHint: 'Ukutshintsha umuntu kuguqula konke okubonakalayo kuye ngomsebenzi wakhe.',
      currentActivePersona: 'Umuntu Osetshenziswayo Khathesi',
    },
    common: {
      save: 'Londoloza',
      cancel: 'Cima',
      close: 'Vala',
      confirm: 'Qinisekisa',
      loading: 'Kusalayishwa...',
      error: 'Kube lephutha',
      success: 'Kuhambe kuhle',
      active: 'Kuyasebenza',
      date: 'Ilanga',
      action: 'Isenzo',
      verified: 'Kuqinisekisiwe',
    },
  },
};
