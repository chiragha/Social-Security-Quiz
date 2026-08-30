const questions = [
  // =========================
  // CHAPTER I - PRELIMINARY
  // =========================

  {
    id: 1,
    section: "Section 1",
    chapter: "Chapter I – Preliminary",
    question: "Which section deals with Short title, extent, commencement and application?",
    options: ["Section 1", "Section 2", "Section 3", "Section 4"],
    answer: "Section 1",
    explanation: "Section 1 deals with Short title, extent, commencement and application."
  },
  {
    id: 2,
    section: "Section 2",
    chapter: "Chapter I – Preliminary",
    question: "Which section deals with Definitions?",
    options: ["Section 1", "Section 2", "Section 3", "Section 4"],
    answer: "Section 2",
    explanation: "Section 2 deals with Definitions."
  },
  {
    id: 3,
    section: "Section 3",
    chapter: "Chapter I – Preliminary",
    question: "Which section deals with Registration and cancellation of an establishment?",
    options: ["Section 1", "Section 2", "Section 3", "Section 4"],
    answer: "Section 3",
    explanation: "Section 3 deals with Registration and cancellation of an establishment."
  },

  // =========================
  // CHAPTER II - SOCIAL SECURITY ORGANISATIONS
  // =========================

  {
    id: 4,
    section: "Section 4",
    chapter: "Chapter II – Social Security Organisations",
    question: "Which section deals with Constitution of Board of Trustees of Employees’ Provident Fund?",
    options: ["Section 4", "Section 5", "Section 6", "Section 7"],
    answer: "Section 4",
    explanation: "Section 4 deals with Constitution of Board of Trustees of Employees’ Provident Fund."
  },
  {
    id: 5,
    section: "Section 5",
    chapter: "Chapter II – Social Security Organisations",
    question: "Which section deals with Constitution of Employees’ State Insurance Corporation?",
    options: ["Section 4", "Section 5", "Section 6", "Section 7"],
    answer: "Section 5",
    explanation: "Section 5 deals with Constitution of Employees’ State Insurance Corporation."
  },
  {
    id: 6,
    section: "Section 6",
    chapter: "Chapter II – Social Security Organisations",
    question: "Which section deals with National Social Security Board and State Unorganised Workers’ Board?",
    options: ["Section 5", "Section 6", "Section 7", "Section 8"],
    answer: "Section 6",
    explanation: "Section 6 deals with National Social Security Board and State Unorganised Workers’ Board."
  },
  {
    id: 7,
    section: "Section 7",
    chapter: "Chapter II – Social Security Organisations",
    question: "Which section deals with Constitution of State Building Workers’ Welfare Boards?",
    options: ["Section 5", "Section 6", "Section 7", "Section 8"],
    answer: "Section 7",
    explanation: "Section 7 deals with Constitution of State Building Workers’ Welfare Boards."
  },
  {
    id: 8,
    section: "Section 8",
    chapter: "Chapter II – Social Security Organisations",
    question: "Which section deals with Disqualification and removal of a member of any Social Security Organisation?",
    options: ["Section 7", "Section 8", "Section 9", "Section 10"],
    answer: "Section 8",
    explanation: "Section 8 deals with Disqualification and removal of a member of any Social Security Organisation."
  },
  {
    id: 9,
    section: "Section 9",
    chapter: "Chapter II – Social Security Organisations",
    question: "Which section deals with Procedure for transaction of business of Social Security Organisation, etc.?",
    options: ["Section 8", "Section 9", "Section 10", "Section 11"],
    answer: "Section 9",
    explanation: "Section 9 deals with Procedure for transaction of business of Social Security Organisation, etc."
  },
  {
    id: 10,
    section: "Section 10",
    chapter: "Chapter II – Social Security Organisations",
    question: "Which section deals with Executive Heads of Central Board and Corporation?",
    options: ["Section 9", "Section 10", "Section 11", "Section 12"],
    answer: "Section 10",
    explanation: "Section 10 deals with Executive Heads of Central Board and Corporation."
  },
  {
    id: 11,
    section: "Section 11",
    chapter: "Chapter II – Social Security Organisations",
    question: "Which section deals with Supersession of Corporation, Central Board, National Social Security Board or State Unorganised Workers’ Board or the Building Workers’ Welfare Board?",
    options: ["Section 10", "Section 11", "Section 12", "Section 13"],
    answer: "Section 11",
    explanation: "Section 11 deals with Supersession of Corporation, Central Board, National Social Security Board or State Unorganised Workers’ Board or the Building Workers’ Welfare Board."
  },
  {
    id: 12,
    section: "Section 12",
    chapter: "Chapter II – Social Security Organisations",
    question: "Which section deals with State Board, Regional Boards, local committees, etc.?",
    options: ["Section 11", "Section 12", "Section 13", "Section 14"],
    answer: "Section 12",
    explanation: "Section 12 deals with State Board, Regional Boards, local committees, etc."
  },
  {
    id: 13,
    section: "Section 13",
    chapter: "Chapter II – Social Security Organisations",
    question: "Which section deals with Entrustment of additional functions to Social Security Organisations?",
    options: ["Section 11", "Section 12", "Section 13", "Section 14"],
    answer: "Section 13",
    explanation: "Section 13 deals with Entrustment of additional functions to Social Security Organisations."
  },

  // =========================
  // CHAPTER III - EMPLOYEES' PROVIDENT FUND
  // =========================

  {
    id: 14,
    section: "Section 14",
    chapter: "Chapter III – Employees’ Provident Fund",
    question: "Which section deals with Appointment of officers of Central Board?",
    options: ["Section 14", "Section 15", "Section 16", "Section 17"],
    answer: "Section 14",
    explanation: "Section 14 deals with Appointment of officers of Central Board."
  },
  {
    id: 15,
    section: "Section 15",
    chapter: "Chapter III – Employees’ Provident Fund",
    question: "Which section deals with Schemes?",
    options: ["Section 14", "Section 15", "Section 16", "Section 17"],
    answer: "Section 15",
    explanation: "Section 15 deals with Schemes."
  },
  {
    id: 16,
    section: "Section 16",
    chapter: "Chapter III – Employees’ Provident Fund",
    question: "Which section deals with Funds?",
    options: ["Section 15", "Section 16", "Section 17", "Section 18"],
    answer: "Section 16",
    explanation: "Section 16 deals with Funds."
  },
  {
    id: 17,
    section: "Section 17",
    chapter: "Chapter III – Employees’ Provident Fund",
    question: "Which section deals with Contribution in respect of employees and contractors?",
    options: ["Section 16", "Section 17", "Section 18", "Section 19"],
    answer: "Section 17",
    explanation: "Section 17 deals with Contribution in respect of employees and contractors."
  },
  {
    id: 18,
    section: "Section 18",
    chapter: "Chapter III – Employees’ Provident Fund",
    question: "Which section deals with Fund to be recognised under Act 43 of 1961?",
    options: ["Section 17", "Section 18", "Section 19", "Section 20"],
    answer: "Section 18",
    explanation: "Section 18 deals with Fund to be recognised under Act 43 of 1961."
  },
  {
    id: 19,
    section: "Section 19",
    chapter: "Chapter III – Employees’ Provident Fund",
    question: "Which section deals with Priority of payment of contributions over other debts?",
    options: ["Section 18", "Section 19", "Section 20", "Section 21"],
    answer: "Section 19",
    explanation: "Section 19 deals with Priority of payment of contributions over other debts."
  },
  {
    id: 20,
    section: "Section 20",
    chapter: "Chapter III – Employees’ Provident Fund",
    question: "Which section deals with Chapter not to apply to certain establishments?",
    options: ["Section 19", "Section 20", "Section 21", "Section 22"],
    answer: "Section 20",
    explanation: "Section 20 deals with Chapter not to apply to certain establishments."
  },
  {
    id: 21,
    section: "Section 21",
    chapter: "Chapter III – Employees’ Provident Fund",
    question: "Which section deals with Authorising certain employers to maintain provident fund accounts?",
    options: ["Section 20", "Section 21", "Section 22", "Section 23"],
    answer: "Section 21",
    explanation: "Section 21 deals with Authorising certain employers to maintain provident fund accounts."
  },
  {
    id: 22,
    section: "Section 22",
    chapter: "Chapter III – Employees’ Provident Fund",
    question: "Which section deals with Transfer of accounts?",
    options: ["Section 21", "Section 22", "Section 23", "Section 24"],
    answer: "Section 22",
    explanation: "Section 22 deals with Transfer of accounts."
  },
  {
    id: 23,
    section: "Section 23",
    chapter: "Chapter III – Employees’ Provident Fund",
    question: "Which section deals with Appeal to Tribunal?",
    options: ["Section 21", "Section 22", "Section 23", "Section 24"],
    answer: "Section 23",
    explanation: "Section 23 deals with Appeal to Tribunal."
  },

  // =========================
  // CHAPTER IV - EMPLOYEES STATE INSURANCE CORPORATION
  // =========================

  {
    id: 24,
    section: "Section 24",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Principal Officers and other staff?",
    options: ["Section 24", "Section 25", "Section 26", "Section 27"],
    answer: "Section 24",
    explanation: "Section 24 deals with Principal Officers and other staff."
  },
  {
    id: 25,
    section: "Section 25",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Employees’ State Insurance Fund?",
    options: ["Section 24", "Section 25", "Section 26", "Section 27"],
    answer: "Section 25",
    explanation: "Section 25 deals with Employees’ State Insurance Fund."
  },
  {
    id: 26,
    section: "Section 26",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Purposes for which Employees’ State Insurance Fund may be expended?",
    options: ["Section 25", "Section 26", "Section 27", "Section 28"],
    answer: "Section 26",
    explanation: "Section 26 deals with Purposes for which Employees’ State Insurance Fund may be expended."
  },
  {
    id: 27,
    section: "Section 27",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Holding of property, etc.?",
    options: ["Section 26", "Section 27", "Section 28", "Section 29"],
    answer: "Section 27",
    explanation: "Section 27 deals with Holding of property, etc."
  },
  {
    id: 28,
    section: "Section 28",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with All employees to be insured?",
    options: ["Section 27", "Section 28", "Section 29", "Section 30"],
    answer: "Section 28",
    explanation: "Section 28 deals with All employees to be insured."
  },
  {
    id: 29,
    section: "Section 29",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Contributions?",
    options: ["Section 28", "Section 29", "Section 30", "Section 31"],
    answer: "Section 29",
    explanation: "Section 29 deals with Contributions."
  },
  {
    id: 30,
    section: "Section 30",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Administrative expenses?",
    options: ["Section 29", "Section 30", "Section 31", "Section 32"],
    answer: "Section 30",
    explanation: "Section 30 deals with Administrative expenses."
  },
  {
    id: 31,
    section: "Section 31",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Provisions as to payment of contributions by employer, etc.?",
    options: ["Section 30", "Section 31", "Section 32", "Section 33"],
    answer: "Section 31",
    explanation: "Section 31 deals with Provisions as to payment of contributions by employer, etc."
  },
  {
    id: 32,
    section: "Section 32",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Benefits?",
    options: ["Section 31", "Section 32", "Section 33", "Section 34"],
    answer: "Section 32",
    explanation: "Section 32 deals with Benefits."
  },
  {
    id: 33,
    section: "Section 33",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Corporation’s power to promote measures for health, etc., of Insured Persons?",
    options: ["Section 32", "Section 33", "Section 34", "Section 35"],
    answer: "Section 33",
    explanation: "Section 33 deals with Corporation’s power to promote measures for health, etc., of Insured Persons."
  },
  {
    id: 34,
    section: "Section 34",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Presumption as to accident arising in course of employment?",
    options: ["Section 33", "Section 34", "Section 35", "Section 36"],
    answer: "Section 34",
    explanation: "Section 34 deals with Presumption as to accident arising in course of employment."
  },
  {
    id: 35,
    section: "Section 35",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Accidents happening while acting in breach of law, etc.?",
    options: ["Section 34", "Section 35", "Section 36", "Section 37"],
    answer: "Section 35",
    explanation: "Section 35 deals with Accidents happening while acting in breach of law, etc."
  },
  {
    id: 36,
    section: "Section 36",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Occupational disease?",
    options: ["Section 35", "Section 36", "Section 37", "Section 38"],
    answer: "Section 36",
    explanation: "Section 36 deals with Occupational disease."
  },
  {
    id: 37,
    section: "Section 37",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with References to medical board?",
    options: ["Section 36", "Section 37", "Section 38", "Section 39"],
    answer: "Section 37",
    explanation: "Section 37 deals with References to medical board."
  },
  {
    id: 38,
    section: "Section 38",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Dependants’ benefit?",
    options: ["Section 37", "Section 38", "Section 39", "Section 40"],
    answer: "Section 38",
    explanation: "Section 38 deals with Dependants’ benefit."
  },
  {
    id: 39,
    section: "Section 39",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Medical benefit?",
    options: ["Section 38", "Section 39", "Section 40", "Section 41"],
    answer: "Section 39",
    explanation: "Section 39 deals with Medical benefit."
  },
  {
    id: 40,
    section: "Section 40",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Provision of medical treatment by State Government or by Corporation?",
    options: ["Section 39", "Section 40", "Section 41", "Section 42"],
    answer: "Section 40",
    explanation: "Section 40 deals with Provision of medical treatment by State Government or by Corporation."
  },
  {
    id: 41,
    section: "Section 41",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with General provisions as to benefits?",
    options: ["Section 40", "Section 41", "Section 42", "Section 43"],
    answer: "Section 41",
    explanation: "Section 41 deals with General provisions as to benefits."
  },
  {
    id: 42,
    section: "Section 42",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Corporation’s rights when an employer fails to register, etc.?",
    options: ["Section 41", "Section 42", "Section 43", "Section 44"],
    answer: "Section 42",
    explanation: "Section 42 deals with Corporation’s rights when an employer fails to register, etc."
  },
  {
    id: 43,
    section: "Section 43",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Liability of owner or occupier of factories, etc, for excessive sickness benefit?",
    options: ["Section 42", "Section 43", "Section 44", "Section 45"],
    answer: "Section 43",
    explanation: "Section 43 deals with Liability of owner or occupier of factories, etc, for excessive sickness benefit."
  },
  {
    id: 44,
    section: "Section 44",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Scheme for other beneficiaries?",
    options: ["Section 43", "Section 44", "Section 45", "Section 46"],
    answer: "Section 44",
    explanation: "Section 44 deals with Scheme for other beneficiaries."
  },
  {
    id: 45,
    section: "Section 45",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Scheme for unorganised workers, gig workers and platform workers?",
    options: ["Section 44", "Section 45", "Section 46", "Section 47"],
    answer: "Section 45",
    explanation: "Section 45 deals with Scheme for unorganised workers, gig workers and platform workers."
  },
  {
    id: 46,
    section: "Section 46",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Exemption of factories or other establishments belonging to Government or any local authority?",
    options: ["Section 45", "Section 46", "Section 47", "Section 48"],
    answer: "Section 46",
    explanation: "Section 46 deals with Exemption of factories or other establishments belonging to Government or any local authority."
  },
  {
    id: 47,
    section: "Section 47",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Contributions, etc., due to corporation to have priority over other debts?",
    options: ["Section 46", "Section 47", "Section 48", "Section 49"],
    answer: "Section 47",
    explanation: "Section 47 deals with Contributions, etc., due to corporation to have priority over other debts."
  },
  {
    id: 48,
    section: "Section 48",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Constitution of Employees Insurance Court?",
    options: ["Section 47", "Section 48", "Section 49", "Section 50"],
    answer: "Section 48",
    explanation: "Section 48 deals with Constitution of Employees Insurance Court."
  },
  {
    id: 49,
    section: "Section 49",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Matters to be decided by Employees Insurance Court?",
    options: ["Section 48", "Section 49", "Section 50", "Section 51"],
    answer: "Section 49",
    explanation: "Section 49 deals with Matters to be decided by Employees Insurance Court."
  },
  {
    id: 50,
    section: "Section 50",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Powers of Employees Insurance Court?",
    options: ["Section 49", "Section 50", "Section 51", "Section 52"],
    answer: "Section 50",
    explanation: "Section 50 deals with Powers of Employees Insurance Court."
  },
  {
    id: 51,
    section: "Section 51",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Proceedings of Employees Insurance courts?",
    options: ["Section 50", "Section 51", "Section 52", "Section 53"],
    answer: "Section 51",
    explanation: "Section 51 deals with Proceedings of Employees Insurance courts."
  },
  {
    id: 52,
    section: "Section 52",
    chapter: "Chapter IV – Employees State Insurance Corporation",
    question: "Which section deals with Appeal to High Court?",
    options: ["Section 50", "Section 51", "Section 52", "Section 53"],
    answer: "Section 52",
    explanation: "Section 52 deals with Appeal to High Court."
  },

  // =========================
  // CHAPTER V - GRATUITY
  // =========================

  {
    id: 53,
    section: "Section 53",
    chapter: "Chapter V – Gratuity",
    question: "Which section deals with Payment of gratuity?",
    options: ["Section 53", "Section 54", "Section 55", "Section 56"],
    answer: "Section 53",
    explanation: "Section 53 deals with Payment of gratuity."
  },
  {
    id: 54,
    section: "Section 54",
    chapter: "Chapter V – Gratuity",
    question: "Which section deals with Continuous service?",
    options: ["Section 53", "Section 54", "Section 55", "Section 56"],
    answer: "Section 54",
    explanation: "Section 54 deals with Continuous service."
  },
  {
    id: 55,
    section: "Section 55",
    chapter: "Chapter V – Gratuity",
    question: "Which section deals with Nomination?",
    options: ["Section 54", "Section 55", "Section 56", "Section 57"],
    answer: "Section 55",
    explanation: "Section 55 deals with Nomination."
  },
  {
    id: 56,
    section: "Section 56",
    chapter: "Chapter V – Gratuity",
    question: "Which section deals with Determination of amount of gratuity?",
    options: ["Section 55", "Section 56", "Section 57", "Section 58"],
    answer: "Section 56",
    explanation: "Section 56 deals with Determination of amount of gratuity."
  },
  {
    id: 57,
    section: "Section 57",
    chapter: "Chapter V – Gratuity",
    question: "Which section deals with Compulsory Insurance?",
    options: ["Section 56", "Section 57", "Section 58", "Section 59"],
    answer: "Section 57",
    explanation: "Section 57 deals with Compulsory Insurance."
  },
  {
    id: 58,
    section: "Section 58",
    chapter: "Chapter V – Gratuity",
    question: "Which section deals with Competent authority?",
    options: ["Section 56", "Section 57", "Section 58", "Section 59"],
    answer: "Section 58",
    explanation: "Section 58 deals with Competent authority."
  },

  // =========================
  // CHAPTER VI - MATERNITY BENEFIT
  // =========================

  {
    id: 59,
    section: "Section 59",
    chapter: "Chapter VI – Maternity Benefit",
    question: "Which section deals with Employment of, or work by, women prohibited during certain period?",
    options: ["Section 59", "Section 60", "Section 61", "Section 62"],
    answer: "Section 59",
    explanation: "Section 59 deals with Employment of, or work by, women prohibited during certain period."
  },
  {
    id: 60,
    section: "Section 60",
    chapter: "Chapter VI – Maternity Benefit",
    question: "Which section deals with Right to payment of maternity benefit?",
    options: ["Section 59", "Section 60", "Section 61", "Section 62"],
    answer: "Section 60",
    explanation: "Section 60 deals with Right to payment of maternity benefit."
  },
  {
    id: 61,
    section: "Section 61",
    chapter: "Chapter VI – Maternity Benefit",
    question: "Which section deals with Continuance of payment of maternity benefit in certain cases?",
    options: ["Section 60", "Section 61", "Section 62", "Section 63"],
    answer: "Section 61",
    explanation: "Section 61 deals with Continuance of payment of maternity benefit in certain cases."
  },
  {
    id: 62,
    section: "Section 62",
    chapter: "Chapter VI – Maternity Benefit",
    question: "Which section deals with Notice of claim for maternity benefit and payment thereof?",
    options: ["Section 61", "Section 62", "Section 63", "Section 64"],
    answer: "Section 62",
    explanation: "Section 62 deals with Notice of claim for maternity benefit and payment thereof."
  },
  {
    id: 63,
    section: "Section 63",
    chapter: "Chapter VI – Maternity Benefit",
    question: "Which section deals with Payment of maternity benefit in case of death of a woman?",
    options: ["Section 62", "Section 63", "Section 64", "Section 65"],
    answer: "Section 63",
    explanation: "Section 63 deals with Payment of maternity benefit in case of death of a woman."
  },
  {
    id: 64,
    section: "Section 64",
    chapter: "Chapter VI – Maternity Benefit",
    question: "Which section deals with Payment of medical bonus?",
    options: ["Section 63", "Section 64", "Section 65", "Section 66"],
    answer: "Section 64",
    explanation: "Section 64 deals with Payment of medical bonus."
  },
  {
    id: 65,
    section: "Section 65",
    chapter: "Chapter VI – Maternity Benefit",
    question: "Which section deals with Leave for miscarriage, etc.?",
    options: ["Section 64", "Section 65", "Section 66", "Section 67"],
    answer: "Section 65",
    explanation: "Section 65 deals with Leave for miscarriage, etc."
  },
  {
    id: 66,
    section: "Section 66",
    chapter: "Chapter VI – Maternity Benefit",
    question: "Which section deals with Nursing breaks?",
    options: ["Section 65", "Section 66", "Section 67", "Section 68"],
    answer: "Section 66",
    explanation: "Section 66 deals with Nursing breaks."
  },
  {
    id: 67,
    section: "Section 67",
    chapter: "Chapter VI – Maternity Benefit",
    question: "Which section deals with Creche facility?",
    options: ["Section 66", "Section 67", "Section 68", "Section 69"],
    answer: "Section 67",
    explanation: "Section 67 deals with Creche facility."
  },
  {
    id: 68,
    section: "Section 68",
    chapter: "Chapter VI – Maternity Benefit",
    question: "Which section deals with Dismissal for absence during pregnancy?",
    options: ["Section 67", "Section 68", "Section 69", "Section 70"],
    answer: "Section 68",
    explanation: "Section 68 deals with Dismissal for absence during pregnancy."
  },
  {
    id: 69,
    section: "Section 69",
    chapter: "Chapter VI – Maternity Benefit",
    question: "Which section deals with No deduction of wages in certain cases?",
    options: ["Section 68", "Section 69", "Section 70", "Section 71"],
    answer: "Section 69",
    explanation: "Section 69 deals with No deduction of wages in certain cases."
  },
  {
    id: 70,
    section: "Section 70",
    chapter: "Chapter VI – Maternity Benefit",
    question: "Which section deals with Forfeiture of maternity benefit?",
    options: ["Section 69", "Section 70", "Section 71", "Section 72"],
    answer: "Section 70",
    explanation: "Section 70 deals with Forfeiture of maternity benefit."
  },
  {
    id: 71,
    section: "Section 71",
    chapter: "Chapter VI – Maternity Benefit",
    question: "Which section deals with Duties of employer?",
    options: ["Section 70", "Section 71", "Section 72", "Section 73"],
    answer: "Section 71",
    explanation: "Section 71 deals with Duties of employer."
  },
  {
    id: 72,
    section: "Section 72",
    chapter: "Chapter VI – Maternity Benefit",
    question: "Which section deals with Power of Inspector-cum-facilitator to direct payments to be made?",
    options: ["Section 71", "Section 72", "Section 73", "Section 74"],
    answer: "Section 72",
    explanation: "Section 72 deals with Power of Inspector-cum-facilitator to direct payments to be made."
  },

  // =========================
  // CHAPTER VII - EMPLOYEES' COMPENSATION
  // =========================

  {
    id: 73,
    section: "Section 73",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Reports of fatal accidents and serious bodily injuries?",
    options: ["Section 73", "Section 74", "Section 75", "Section 76"],
    answer: "Section 73",
    explanation: "Section 73 deals with Reports of fatal accidents and serious bodily injuries."
  },
  {
    id: 74,
    section: "Section 74",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Employer’s liability for compensation?",
    options: ["Section 73", "Section 74", "Section 75", "Section 76"],
    answer: "Section 74",
    explanation: "Section 74 deals with Employer’s liability for compensation."
  },
  {
    id: 75,
    section: "Section 75",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Compensation in case of death of or injury in plantation?",
    options: ["Section 74", "Section 75", "Section 76", "Section 77"],
    answer: "Section 75",
    explanation: "Section 75 deals with Compensation in case of death of or injury in plantation."
  },
  {
    id: 76,
    section: "Section 76",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Amount of compensation?",
    options: ["Section 75", "Section 76", "Section 77", "Section 78"],
    answer: "Section 76",
    explanation: "Section 76 deals with Amount of compensation."
  },
  {
    id: 77,
    section: "Section 77",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Compensation to be paid when due and damages for default?",
    options: ["Section 76", "Section 77", "Section 78", "Section 79"],
    answer: "Section 77",
    explanation: "Section 77 deals with Compensation to be paid when due and damages for default."
  },
  {
    id: 78,
    section: "Section 78",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Method of calculating monthly wages for purposes of compensation?",
    options: ["Section 77", "Section 78", "Section 79", "Section 80"],
    answer: "Section 78",
    explanation: "Section 78 deals with Method of calculating monthly wages for purposes of compensation."
  },
  {
    id: 79,
    section: "Section 79",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Review?",
    options: ["Section 78", "Section 79", "Section 80", "Section 81"],
    answer: "Section 79",
    explanation: "Section 79 deals with Review."
  },
  {
    id: 80,
    section: "Section 80",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Commutation of half-monthly payments?",
    options: ["Section 79", "Section 80", "Section 81", "Section 82"],
    answer: "Section 80",
    explanation: "Section 80 deals with Commutation of half-monthly payments."
  },
  {
    id: 81,
    section: "Section 81",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Distribution of compensation?",
    options: ["Section 80", "Section 81", "Section 82", "Section 83"],
    answer: "Section 81",
    explanation: "Section 81 deals with Distribution of compensation."
  },
  {
    id: 82,
    section: "Section 82",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Notice and claim?",
    options: ["Section 81", "Section 82", "Section 83", "Section 84"],
    answer: "Section 82",
    explanation: "Section 82 deals with Notice and claim."
  },
  {
    id: 83,
    section: "Section 83",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Special provisions relating to accidents occurring outside Indian Territory?",
    options: ["Section 82", "Section 83", "Section 84", "Section 85"],
    answer: "Section 83",
    explanation: "Section 83 deals with Special provisions relating to accidents occurring outside Indian Territory."
  },
  {
    id: 84,
    section: "Section 84",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Medical examination?",
    options: ["Section 83", "Section 84", "Section 85", "Section 86"],
    answer: "Section 84",
    explanation: "Section 84 deals with Medical examination."
  },
  {
    id: 85,
    section: "Section 85",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Contracting?",
    options: ["Section 84", "Section 85", "Section 86", "Section 87"],
    answer: "Section 85",
    explanation: "Section 85 deals with Contracting."
  },
  {
    id: 86,
    section: "Section 86",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Remedies of employer against stranger?",
    options: ["Section 85", "Section 86", "Section 87", "Section 88"],
    answer: "Section 86",
    explanation: "Section 86 deals with Remedies of employer against stranger."
  },
  {
    id: 87,
    section: "Section 87",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Insolvency of employer?",
    options: ["Section 86", "Section 87", "Section 88", "Section 89"],
    answer: "Section 87",
    explanation: "Section 87 deals with Insolvency of employer."
  },
  {
    id: 88,
    section: "Section 88",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Power to require from employers statements regarding fatal accidents?",
    options: ["Section 87", "Section 88", "Section 89", "Section 90"],
    answer: "Section 88",
    explanation: "Section 88 deals with Power to require from employers statements regarding fatal accidents."
  },
  {
    id: 89,
    section: "Section 89",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Registration of agreements?",
    options: ["Section 88", "Section 89", "Section 90", "Section 91"],
    answer: "Section 89",
    explanation: "Section 89 deals with Registration of agreements."
  },
  {
    id: 90,
    section: "Section 90",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Reference to competent authority?",
    options: ["Section 89", "Section 90", "Section 91", "Section 92"],
    answer: "Section 90",
    explanation: "Section 90 deals with Reference to competent authority."
  },
  {
    id: 91,
    section: "Section 91",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Appointment of competent authority?",
    options: ["Section 90", "Section 91", "Section 92", "Section 93"],
    answer: "Section 91",
    explanation: "Section 91 deals with Appointment of competent authority."
  },
  {
    id: 92,
    section: "Section 92",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Venue of proceedings and transfer?",
    options: ["Section 91", "Section 92", "Section 93", "Section 94"],
    answer: "Section 92",
    explanation: "Section 92 deals with Venue of proceedings and transfer."
  },
  {
    id: 93,
    section: "Section 93",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Form of application?",
    options: ["Section 92", "Section 93", "Section 94", "Section 95"],
    answer: "Section 93",
    explanation: "Section 93 deals with Form of application."
  },
  {
    id: 94,
    section: "Section 94",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Power of competent authority to require further deposit in cases of fatal accident?",
    options: ["Section 93", "Section 94", "Section 95", "Section 96"],
    answer: "Section 94",
    explanation: "Section 94 deals with Power of competent authority to require further deposit in cases of fatal accident."
  },
  {
    id: 95,
    section: "Section 95",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Powers and procedure of competent authority?",
    options: ["Section 94", "Section 95", "Section 96", "Section 97"],
    answer: "Section 95",
    explanation: "Section 95 deals with Powers and procedure of competent authority."
  },
  {
    id: 96,
    section: "Section 96",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Appearance of parties?",
    options: ["Section 95", "Section 96", "Section 97", "Section 98"],
    answer: "Section 96",
    explanation: "Section 96 deals with Appearance of parties."
  },
  {
    id: 97,
    section: "Section 97",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Method of recording evidence?",
    options: ["Section 96", "Section 97", "Section 98", "Section 99"],
    answer: "Section 97",
    explanation: "Section 97 deals with Method of recording evidence."
  },
  {
    id: 98,
    section: "Section 98",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Power to submit cases?",
    options: ["Section 97", "Section 98", "Section 99", "Section 100"],
    answer: "Section 98",
    explanation: "Section 98 deals with Power to submit cases."
  },
  {
    id: 99,
    section: "Section 99",
    chapter: "Chapter VII – Employees’ Compensation",
    question: "Which section deals with Appeal against order of competent authority?",
    options: ["Section 98", "Section 99", "Section 100", "Section 101"],
    answer: "Section 99",
    explanation: "Section 99 deals with Appeal against order of competent authority."
  },

  // =========================
  // CHAPTER VIII
  // =========================

  {
    id: 100,
    section: "Section 100",
    chapter: "Chapter VIII – Social Security and Cess in Respect of Building and Other Construction Workers",
    question: "Which section deals with Levy and collection of cess?",
    options: ["Section 100", "Section 101", "Section 102", "Section 103"],
    answer: "Section 100",
    explanation: "Section 100 deals with Levy and collection of cess."
  },
  {
    id: 101,
    section: "Section 101",
    chapter: "Chapter VIII – Social Security and Cess in Respect of Building and Other Construction Workers",
    question: "Which section deals with Interest payable on delay in payment of cess?",
    options: ["Section 100", "Section 101", "Section 102", "Section 103"],
    answer: "Section 101",
    explanation: "Section 101 deals with Interest payable on delay in payment of cess."
  },
  {
    id: 102,
    section: "Section 102",
    chapter: "Chapter VIII – Social Security and Cess in Respect of Building and Other Construction Workers",
    question: "Which section deals with Power to exempt from cess?",
    options: ["Section 101", "Section 102", "Section 103", "Section 104"],
    answer: "Section 102",
    explanation: "Section 102 deals with Power to exempt from cess."
  },
  {
    id: 103,
    section: "Section 103",
    chapter: "Chapter VIII – Social Security and Cess in Respect of Building and Other Construction Workers",
    question: "Which section deals with Self-assessment of cess?",
    options: ["Section 102", "Section 103", "Section 104", "Section 105"],
    answer: "Section 103",
    explanation: "Section 103 deals with Self-assessment of cess."
  },
  {
    id: 104,
    section: "Section 104",
    chapter: "Chapter VIII – Social Security and Cess in Respect of Building and Other Construction Workers",
    question: "Which section deals with Penalty for non-payment of cess within the specified time?",
    options: ["Section 103", "Section 104", "Section 105", "Section 106"],
    answer: "Section 104",
    explanation: "Section 104 deals with Penalty for non-payment of cess within the specified time."
  },
  {
    id: 105,
    section: "Section 105",
    chapter: "Chapter VIII – Social Security and Cess in Respect of Building and Other Construction Workers",
    question: "Which section deals with Appeal to appellate authority?",
    options: ["Section 104", "Section 105", "Section 106", "Section 107"],
    answer: "Section 105",
    explanation: "Section 105 deals with Appeal to appellate authority."
  },
  {
    id: 106,
    section: "Section 106",
    chapter: "Chapter VIII – Social Security and Cess in Respect of Building and Other Construction Workers",
    question: "Which section deals with Registration of building workers as beneficiaries?",
    options: ["Section 105", "Section 106", "Section 107", "Section 108"],
    answer: "Section 106",
    explanation: "Section 106 deals with Registration of building workers as beneficiaries."
  },
  {
    id: 107,
    section: "Section 107",
    chapter: "Chapter VIII – Social Security and Cess in Respect of Building and Other Construction Workers",
    question: "Which section deals with Cessation as a beneficiary?",
    options: ["Section 106", "Section 107", "Section 108", "Section 109"],
    answer: "Section 107",
    explanation: "Section 107 deals with Cessation as a beneficiary."
  },
  {
    id: 108,
    section: "Section 108",
    chapter: "Chapter VIII – Social Security and Cess in Respect of Building and Other Construction Workers",
    question: "Which section deals with Building and other construction worker’s welfare Fund and its applications?",
    options: ["Section 107", "Section 108", "Section 109", "Section 110"],
    answer: "Section 108",
    explanation: "Section 108 deals with Building and other construction worker’s welfare Fund and its applications."
  },

  // =========================
  // CHAPTER IX
  // =========================

  {
    id: 109,
    section: "Section 109",
    chapter: "Chapter IX – Social Security for Unorganised Workers, Gig Workers and Platform Workers",
    question: "Which section deals with Framing of schemes for unorganised workers?",
    options: ["Section 109", "Section 110", "Section 111", "Section 112"],
    answer: "Section 109",
    explanation: "Section 109 deals with Framing of schemes for unorganised workers."
  },
  {
    id: 110,
    section: "Section 110",
    chapter: "Chapter IX – Social Security for Unorganised Workers, Gig Workers and Platform Workers",
    question: "Which section deals with Funding of state government schemes?",
    options: ["Section 109", "Section 110", "Section 111", "Section 112"],
    answer: "Section 110",
    explanation: "Section 110 deals with Funding of state government schemes."
  },
  {
    id: 111,
    section: "Section 111",
    chapter: "Chapter IX – Social Security for Unorganised Workers, Gig Workers and Platform Workers",
    question: "Which section deals with Record keeping?",
    options: ["Section 110", "Section 111", "Section 112", "Section 113"],
    answer: "Section 111",
    explanation: "Section 111 deals with Record keeping."
  },
  {
    id: 112,
    section: "Section 112",
    chapter: "Chapter IX – Social Security for Unorganised Workers, Gig Workers and Platform Workers",
    question: "Which section deals with Helpline, facilitation centre, etc., for unorganised workers, gig workers and platform workers?",
    options: ["Section 111", "Section 112", "Section 113", "Section 114"],
    answer: "Section 112",
    explanation: "Section 112 deals with Helpline, facilitation centre, etc., for unorganised workers, gig workers and platform workers."
  },
  {
    id: 113,
    section: "Section 113",
    chapter: "Chapter IX – Social Security for Unorganised Workers, Gig Workers and Platform Workers",
    question: "Which section deals with Registration of unorganised workers, gig workers and platform workers?",
    options: ["Section 112", "Section 113", "Section 114", "Section 115"],
    answer: "Section 113",
    explanation: "Section 113 deals with Registration of unorganised workers, gig workers and platform workers."
  },
  {
    id: 114,
    section: "Section 114",
    chapter: "Chapter IX – Social Security for Unorganised Workers, Gig Workers and Platform Workers",
    question: "Which section deals with Schemes for gig workers and platform workers?",
    options: ["Section 113", "Section 114", "Section 115", "Section 116"],
    answer: "Section 114",
    explanation: "Section 114 deals with Schemes for gig workers and platform workers."
  },

  // =========================
  // CHAPTER X - FINANCE AND ACCOUNTS
  // =========================

  {
    id: 115,
    section: "Section 115",
    chapter: "Chapter X – Finance and Accounts",
    question: "Which section deals with Accounts?",
    options: ["Section 115", "Section 116", "Section 117", "Section 118"],
    answer: "Section 115",
    explanation: "Section 115 deals with Accounts."
  },
  {
    id: 116,
    section: "Section 116",
    chapter: "Chapter X – Finance and Accounts",
    question: "Which section deals with Audit?",
    options: ["Section 115", "Section 116", "Section 117", "Section 118"],
    answer: "Section 116",
    explanation: "Section 116 deals with Audit."
  },
  {
    id: 117,
    section: "Section 117",
    chapter: "Chapter X – Finance and Accounts",
    question: "Which section deals with Budget estimates?",
    options: ["Section 116", "Section 117", "Section 118", "Section 119"],
    answer: "Section 117",
    explanation: "Section 117 deals with Budget estimates."
  },
  {
    id: 118,
    section: "Section 118",
    chapter: "Chapter X – Finance and Accounts",
    question: "Which section deals with Annual report?",
    options: ["Section 117", "Section 118", "Section 119", "Section 120"],
    answer: "Section 118",
    explanation: "Section 118 deals with Annual report."
  },
  {
    id: 119,
    section: "Section 119",
    chapter: "Chapter X – Finance and Accounts",
    question: "Which section deals with Valuation of assets and liabilities?",
    options: ["Section 118", "Section 119", "Section 120", "Section 121"],
    answer: "Section 119",
    explanation: "Section 119 deals with Valuation of assets and liabilities."
  },
  {
    id: 120,
    section: "Section 120",
    chapter: "Chapter X – Finance and Accounts",
    question: "Which section deals with Holding of property, etc., by social security organisation?",
    options: ["Section 119", "Section 120", "Section 121", "Section 122"],
    answer: "Section 120",
    explanation: "Section 120 deals with Holding of property, etc., by social security organisation."
  },
  {
    id: 121,
    section: "Section 121",
    chapter: "Chapter X – Finance and Accounts",
    question: "Which section deals with Writing off of losses?",
    options: ["Section 120", "Section 121", "Section 122", "Section 123"],
    answer: "Section 121",
    explanation: "Section 121 deals with Writing off of losses."
  },

  // =========================
  // CHAPTER XI
  // =========================

  {
    id: 122,
    section: "Section 122",
    chapter: "Chapter XI – Authorities, Assessment, Compliance and Recovery",
    question: "Which section deals with Appointment of Inspector-cum-Facilitators and their powers?",
    options: ["Section 122", "Section 123", "Section 124", "Section 125"],
    answer: "Section 122",
    explanation: "Section 122 deals with Appointment of Inspector-cum-Facilitators and their powers."
  },
  {
    id: 123,
    section: "Section 123",
    chapter: "Chapter XI – Authorities, Assessment, Compliance and Recovery",
    question: "Which section deals with Maintenance of records, registers, returns, etc.?",
    options: ["Section 122", "Section 123", "Section 124", "Section 125"],
    answer: "Section 123",
    explanation: "Section 123 deals with Maintenance of records, registers, returns, etc."
  },
  {
    id: 124,
    section: "Section 124",
    chapter: "Chapter XI – Authorities, Assessment, Compliance and Recovery",
    question: "Which section deals with Employer not to reduce wages, etc.?",
    options: ["Section 123", "Section 124", "Section 125", "Section 126"],
    answer: "Section 124",
    explanation: "Section 124 deals with Employer not to reduce wages, etc."
  },
  {
    id: 125,
    section: "Section 125",
    chapter: "Chapter XI – Authorities, Assessment, Compliance and Recovery",
    question: "Which section deals with Assessment and determination of dues from employer?",
    options: ["Section 124", "Section 125", "Section 126", "Section 127"],
    answer: "Section 125",
    explanation: "Section 125 deals with Assessment and determination of dues from employer."
  },
  {
    id: 126,
    section: "Section 126",
    chapter: "Chapter XI – Authorities, Assessment, Compliance and Recovery",
    question: "Which section deals with Appeal against order of Authorised officer relating to chapter IV?",
    options: ["Section 125", "Section 126", "Section 127", "Section 128"],
    answer: "Section 126",
    explanation: "Section 126 deals with Appeal against order of Authorised officer relating to chapter IV."
  },
  {
    id: 127,
    section: "Section 127",
    chapter: "Chapter XI – Authorities, Assessment, Compliance and Recovery",
    question: "Which section deals with Interest on amount due?",
    options: ["Section 126", "Section 127", "Section 128", "Section 129"],
    answer: "Section 127",
    explanation: "Section 127 deals with Interest on amount due."
  },
  {
    id: 128,
    section: "Section 128",
    chapter: "Chapter XI – Authorities, Assessment, Compliance and Recovery",
    question: "Which section deals with Power to recover damages?",
    options: ["Section 127", "Section 128", "Section 129", "Section 130"],
    answer: "Section 128",
    explanation: "Section 128 deals with Power to recover damages."
  },
  {
    id: 129,
    section: "Section 129",
    chapter: "Chapter XI – Authorities, Assessment, Compliance and Recovery",
    question: "Which section deals with Recovery of amount due?",
    options: ["Section 128", "Section 129", "Section 130", "Section 131"],
    answer: "Section 129",
    explanation: "Section 129 deals with Recovery of amount due."
  },
  {
    id: 130,
    section: "Section 130",
    chapter: "Chapter XI – Authorities, Assessment, Compliance and Recovery",
    question: "Which section deals with Validity of certificate and amendment thereof?",
    options: ["Section 129", "Section 130", "Section 131", "Section 132"],
    answer: "Section 130",
    explanation: "Section 130 deals with Validity of certificate and amendment thereof."
  },
  {
    id: 131,
    section: "Section 131",
    chapter: "Chapter XI – Authorities, Assessment, Compliance and Recovery",
    question: "Which section deals with Other modes of recovery?",
    options: ["Section 130", "Section 131", "Section 132", "Section 133"],
    answer: "Section 131",
    explanation: "Section 131 deals with Other modes of recovery."
  },
  {
    id: 132,
    section: "Section 132",
    chapter: "Chapter XI – Authorities, Assessment, Compliance and Recovery",
    question: "Which section deals with Application of certain provisions of Income-tax Act?",
    options: ["Section 131", "Section 132", "Section 133", "Section 134"],
    answer: "Section 132",
    explanation: "Section 132 deals with Application of certain provisions of Income-tax Act."
  },

  // =========================
  // CHAPTER XII - OFFENCES AND PENALTIES
  // =========================

  {
    id: 133,
    section: "Section 133",
    chapter: "Chapter XII – Offences and Penalties",
    question: "Which section deals with Penalty for failure to pay contributions, etc.?",
    options: ["Section 133", "Section 134", "Section 135", "Section 136"],
    answer: "Section 133",
    explanation: "Section 133 deals with Penalty for failure to pay contributions, etc."
  },
  {
    id: 134,
    section: "Section 134",
    chapter: "Chapter XII – Offences and Penalties",
    question: "Which section deals with Enhanced punishment in certain cases after previous conviction?",
    options: ["Section 133", "Section 134", "Section 135", "Section 136"],
    answer: "Section 134",
    explanation: "Section 134 deals with Enhanced punishment in certain cases after previous conviction."
  },
  {
    id: 135,
    section: "Section 135",
    chapter: "Chapter XII – Offences and Penalties",
    question: "Which section deals with Offences by companies?",
    options: ["Section 134", "Section 135", "Section 136", "Section 137"],
    answer: "Section 135",
    explanation: "Section 135 deals with Offences by companies."
  },
  {
    id: 136,
    section: "Section 136",
    chapter: "Chapter XII – Offences and Penalties",
    question: "Which section deals with Cognizance of offences?",
    options: ["Section 135", "Section 136", "Section 137", "Section 138"],
    answer: "Section 136",
    explanation: "Section 136 deals with Cognizance of offences."
  },
  {
    id: 137,
    section: "Section 137",
    chapter: "Chapter XII – Offences and Penalties",
    question: "Which section deals with Prior opportunity before prosecution?",
    options: ["Section 136", "Section 137", "Section 138", "Section 139"],
    answer: "Section 137",
    explanation: "Section 137 deals with Prior opportunity before prosecution."
  },
  {
    id: 138,
    section: "Section 138",
    chapter: "Chapter XII – Offences and Penalties",
    question: "Which section deals with Compounding of offences?",
    options: ["Section 137", "Section 138", "Section 139", "Section 140"],
    answer: "Section 138",
    explanation: "Section 138 deals with Compounding of offences."
  },

  // =========================
  // CHAPTER XIII
  // =========================

  {
    id: 139,
    section: "Section 139",
    chapter: "Chapter XIII – Employment Information and Monitoring",
    question: "Which section deals with Reporting of vacancies to career centres?",
    options: ["Section 139", "Section 140", "Section 141", "Section 142"],
    answer: "Section 139",
    explanation: "Section 139 deals with Reporting of vacancies to career centres."
  },
  {
    id: 140,
    section: "Section 140",
    chapter: "Chapter XIII – Employment Information and Monitoring",
    question: "Which section deals with Exclusions from application of this chapter?",
    options: ["Section 139", "Section 140", "Section 141", "Section 142"],
    answer: "Section 140",
    explanation: "Section 140 deals with Exclusions from application of this chapter."
  },

  // =========================
  // CHAPTER XIV - MISCELLANEOUS
  // =========================

  {
    id: 141,
    section: "Section 141",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Social Security Fund?",
    options: ["Section 141", "Section 142", "Section 143", "Section 144"],
    answer: "Section 141",
    explanation: "Section 141 deals with Social Security Fund."
  },
  {
    id: 142,
    section: "Section 142",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Application of Aadhaar?",
    options: ["Section 141", "Section 142", "Section 143", "Section 144"],
    answer: "Section 142",
    explanation: "Section 142 deals with Application of Aadhaar."
  },
  {
    id: 143,
    section: "Section 143",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Power to exempt establishment?",
    options: ["Section 142", "Section 143", "Section 144", "Section 145"],
    answer: "Section 143",
    explanation: "Section 143 deals with Power to exempt establishment."
  },
  {
    id: 144,
    section: "Section 144",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Power to defer or reduce?",
    options: ["Section 143", "Section 144", "Section 145", "Section 146"],
    answer: "Section 144",
    explanation: "Section 144 deals with Power to defer or reduce."
  },
  {
    id: 145,
    section: "Section 145",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Liability in case of transfer of establishment?",
    options: ["Section 144", "Section 145", "Section 146", "Section 147"],
    answer: "Section 145",
    explanation: "Section 145 deals with Liability in case of transfer of establishment."
  },
  {
    id: 146,
    section: "Section 146",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Members, officers and staff to be public servants?",
    options: ["Section 145", "Section 146", "Section 147", "Section 148"],
    answer: "Section 146",
    explanation: "Section 146 deals with Members, officers and staff to be public servants."
  },
  {
    id: 147,
    section: "Section 147",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Protection of action taken in good faith?",
    options: ["Section 146", "Section 147", "Section 148", "Section 149"],
    answer: "Section 147",
    explanation: "Section 147 deals with Protection of action taken in good faith."
  },
  {
    id: 148,
    section: "Section 148",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Misuse of benefits?",
    options: ["Section 147", "Section 148", "Section 149", "Section 150"],
    answer: "Section 148",
    explanation: "Section 148 deals with Misuse of benefits."
  },
  {
    id: 149,
    section: "Section 149",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Power of central Government to give directions to state government and social security organizations?",
    options: ["Section 148", "Section 149", "Section 150", "Section 151"],
    answer: "Section 149",
    explanation: "Section 149 deals with Power of central Government to give directions to state government and social security organizations."
  },
  {
    id: 150,
    section: "Section 150",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Power to frame schemes?",
    options: ["Section 149", "Section 150", "Section 151", "Section 152"],
    answer: "Section 150",
    explanation: "Section 150 deals with Power to frame schemes."
  },
  {
    id: 151,
    section: "Section 151",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Protection against attachment, etc.?",
    options: ["Section 150", "Section 151", "Section 152", "Section 153"],
    answer: "Section 151",
    explanation: "Section 151 deals with Protection against attachment, etc."
  },
  {
    id: 152,
    section: "Section 152",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Power to amend schedule?",
    options: ["Section 151", "Section 152", "Section 153", "Section 154"],
    answer: "Section 152",
    explanation: "Section 152 deals with Power to amend schedule."
  },
  {
    id: 153,
    section: "Section 153",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Transitional provisions?",
    options: ["Section 152", "Section 153", "Section 154", "Section 155"],
    answer: "Section 153",
    explanation: "Section 153 deals with Transitional provisions."
  },
  {
    id: 154,
    section: "Section 154",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Power of appropriate Government to make rules?",
    options: ["Section 153", "Section 154", "Section 155", "Section 156"],
    answer: "Section 154",
    explanation: "Section 154 deals with Power of appropriate Government to make rules."
  },
  {
    id: 155,
    section: "Section 155",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Power of central Government to make rules?",
    options: ["Section 154", "Section 155", "Section 156", "Section 157"],
    answer: "Section 155",
    explanation: "Section 155 deals with Power of central Government to make rules."
  },
  {
    id: 156,
    section: "Section 156",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Power of state Government to make rules?",
    options: ["Section 155", "Section 156", "Section 157", "Section 158"],
    answer: "Section 156",
    explanation: "Section 156 deals with Power of state Government to make rules."
  },
  {
    id: 157,
    section: "Section 157",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Power of corporation to make regulations?",
    options: ["Section 156", "Section 157", "Section 158", "Section 159"],
    answer: "Section 157",
    explanation: "Section 157 deals with Power of corporation to make regulations."
  },
  {
    id: 158,
    section: "Section 158",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Prior publication of rules, regulations, etc.?",
    options: ["Section 157", "Section 158", "Section 159", "Section 160"],
    answer: "Section 158",
    explanation: "Section 158 deals with Prior publication of rules, regulations, etc."
  },
  {
    id: 159,
    section: "Section 159",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Rules to give effect to arrangements with other countries for the transfer of money paid as compensation?",
    options: ["Section 158", "Section 159", "Section 160", "Section 161"],
    answer: "Section 159",
    explanation: "Section 159 deals with Rules to give effect to arrangements with other countries for the transfer of money paid as compensation."
  },
  {
    id: 160,
    section: "Section 160",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Laying of rules, regulations and schemes, etc.?",
    options: ["Section 159", "Section 160", "Section 161", "Section 162"],
    answer: "Section 160",
    explanation: "Section 160 deals with Laying of rules, regulations and schemes, etc."
  },
  {
    id: 161,
    section: "Section 161",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Effect of laws and agreements inconsistent with this code?",
    options: ["Section 160", "Section 161", "Section 162", "Section 163"],
    answer: "Section 161",
    explanation: "Section 161 deals with Effect of laws and agreements inconsistent with this code."
  },
  {
    id: 162,
    section: "Section 162",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Delegation of powers?",
    options: ["Section 161", "Section 162", "Section 163", "Section 164"],
    answer: "Section 162",
    explanation: "Section 162 deals with Delegation of powers."
  },
  {
    id: 163,
    section: "Section 163",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Power to remove difficulties?",
    options: ["Section 162", "Section 163", "Section 164", "Section 165"],
    answer: "Section 163",
    explanation: "Section 163 deals with Power to remove difficulties."
  },
  {
    id: 164,
    section: "Section 164",
    chapter: "Chapter XIV – Miscellaneous",
    question: "Which section deals with Repeal and savings?",
    options: ["Section 162", "Section 163", "Section 164", "Section 165"],
    answer: "Section 164",
    explanation: "Section 164 deals with Repeal and savings."
  }
];

export default questions;