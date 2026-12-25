// narcan.delivery state reference data
// The single source of truth: edit here, commit, and the site rebuilds.
// Keep this file sorted alphabetically by state name.

window.NALOXONE_DATA = [
  { "state":"Alabama","abbreviation":"AL","last_updated":"2026-09-12",
    "legal_framework":{"naloxone_legal_status":"Prescription/Standing Order/OTC","good_samaritan_overdose_immunity":{"exists":true,"scope":"Caller only, not the person overdosing: immunity from misdemeanor drug charges (DUI excluded) if you call in good faith believing you are first, give your real name, and stay until help arrives."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Statewide standing order.","medicaid_coverage_notes":"Medicaid covers it; copay is $0.65-$3.90, $0 if under 18, pregnant, or in a nursing home.","typical_cost":"OTC ~$45-65"},
      "community_programs":[
        {"name":"Jefferson County Dept. of Health","services":"Free naloxone kits and fentanyl test strips","website":"https://www.jcdh.org","phone":"205-933-9110"},
        {"name":"Alabama Dept. of Mental Health","services":"Free naloxone mailed after a short online training; statewide coordination","website":"https://mh.alabama.gov/faq/standing-order-for-naloxone/"},
        {"name":"Montgomery County Health Department","services":"Free naloxone kits at a walk-in kiosk, no ID or prescription needed (3060 Mobile Highway, Montgomery)","website":"https://www.alabamapublichealth.gov/pharmacy/opioid-reversal.html","phone":"334-293-6400"},
        {"name":"Elmore County Health Department","services":"Free naloxone kits at a walk-in kiosk, no ID or prescription needed (6501 US Highway 231, Wetumpka)","website":"https://www.alabamapublichealth.gov/pharmacy/opioid-reversal.html","phone":"334-567-1171"}
      ],
      "mail_based_programs":[{"name":"Narcan by Mail (Jefferson County Dept. of Health)","cost":"Free","website":"https://www.jcdh.org/SitePages/Programs-Services/CommunityHealth/SubstanceUseandAddiction/NaloxoneFentanylTraining.aspx"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Fastest: Pharmacy (Standing Order/OTC) or Jefferson County Health Dept.","barriers_and_workarounds":"Rural access limited; cost for uninsured. Use mail programs."},
    "sources":["https://www.alabamapublichealth.gov/pharmacy/opioid-reversal.html","https://www.alabamapublichealth.gov/montgomery/contact.html","https://www.alabamapublichealth.gov/elmore/contact.html","https://www.alabamapublichealth.gov/pharmacy/assets/hb208.pdf","https://mh.alabama.gov/faq/standing-order-for-naloxone/","https://www.jcdh.org/SitePages/Programs-Services/CommunityHealth/SubstanceUseandAddiction/NaloxoneFentanylTraining.aspx","https://nextdistro.org/alnarcan"]
  },
  { "state":"Alaska","abbreviation":"AK","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Pharmacist Independent Prescribing","good_samaritan_overdose_immunity":{"exists":true,"scope":"Good-faith callers are protected from certain drug charges if they stay until help arrives and cooperate, including giving ID. A person overdosing who seeks medical help is protected too, without those conditions. Only the drug offenses listed in the law are covered."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Pharmacists prescribe independently.","medicaid_coverage_notes":"Covered. Adult copay is $0.50 if the drug costs $50 or less, $3.50 if more; kids exempt.","typical_cost":"OTC ~$45-65"},
      "community_programs":[
        {"name":"Project HOPE","services":"Free kits through Overdose Response Programs","website":"https://health.alaska.gov/en/services/project-hope-get-naloxone/"},
        {"name":"ANTHC Community Health Vending Machines","services":"Free Narcan plus fentanyl and xylazine test strips, no ID or paperwork needed; machines in Seward, Juneau, and other Alaska communities","website":"https://anthc.org/chvm/"}
      ],
      "mail_based_programs":[{"name":"iknowmine (ANTHC)","cost":"Free","website":"https://www.iknowmine.org/narcan"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy or Project HOPE partner.","barriers_and_workarounds":"Remote villages lack pharmacies; rely on mail/community programs."},
    "sources":["https://health.alaska.gov/en/services/project-hope-get-naloxone/","https://www.iknowmine.org/narcan","https://anthc.org/chvm/","https://codes.findlaw.com/ak/title-11-criminal-law/ak-st-sect-11-71-311.html","https://nastad.org/resources/pharmacists-authority-initiate-harm-reduction-services","https://health.alaska.gov/media/ux4ds44w/ada-compliant-2025-medicaid-recipient-handbook.pdf"]
  },
  { "state":"Arizona","abbreviation":"AZ","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Statewide Standing Order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects both the caller and the overdose victim from possession, use, and drug paraphernalia charges (A.R.S. 13-3423); does not cover sale or other offenses."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Dispense under standing order.","medicaid_coverage_notes":"AHCCCS covers (no copay).","typical_cost":"OTC ~$45-65"},
      "community_programs":[
        {"name":"Arizona Dept. of Health Services","services":"Provides free naloxone to community organizations","website":"https://www.azdhs.gov/opioid/"},
        {"name":"Sonoran Prevention Works","services":"Free naloxone by mail for Arizona residents who do not live near an SPW outreach site, plus in-person outreach in 7 counties","website":"https://spwaz.org/get-supplies/","phone":"480-442-7086"}
      ],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free (injectable or expired Narcan)","website":"https://nextdistro.org/arizona"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Walk into any pharmacy; no Rx needed.","barriers_and_workarounds":"Cost for uninsured; use community programs."},
    "sources":["https://www.azdhs.gov/opioid/naloxone/index.php","https://www.azdhs.gov/documents/prevention/womens-childrens-health/injury-prevention/opioid-prevention/naloxone-standing-order.pdf","https://www.azleg.gov/ars/13/03423.htm","https://azahcccs.gov/Members/BehavioralHealthServices/OpioidUseDisorderAndTreatment/Responsiding_To_An_Opioid_Overdose.html","https://spwaz.org/get-supplies/","https://www.stopodaz.org","https://nextdistro.org/arizona"]
  },
  { "state":"Arkansas","abbreviation":"AR","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Statewide Protocol","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects both the caller and the overdosing person who seek help in good faith; immunity from arrest and simple-possession charges."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Pharmacists initiate therapy under protocol.","medicaid_coverage_notes":"Medicaid covers.","typical_cost":"OTC ~$45-65"},
      "community_programs":[{"name":"ARORP / ReviveAR (formerly Narcansas)","services":"Naloxone locator + overdose response help via the ReviveAR app","website":"https://www.arorp.org/revivear-app/"}],
      "mail_based_programs":[{"name":"NEXT Distro / Northwest Arkansas Harm Reduction","cost":"Free","website":"https://nextdistro.org/arkansas"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy protocol or County Health Dept.","barriers_and_workarounds":"Rural access; use NEXT Distro."},
    "sources":["https://healthy.arkansas.gov/wp-content/uploads/Naloxone_Standing_Order_Dr_Bala.pdf","https://www.arorp.org/revivear-app/","https://nextdistro.org/arkansas","https://nastad.org/resources/pharmacists-authority-initiate-harm-reduction-services"]
  },
  { "state":"California","abbreviation":"CA","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Pharmacist Furnishing Protocol","good_samaritan_overdose_immunity":{"exists":true,"scope":"HSC 11376.5: caller and victim are immune from under-the-influence and personal-use possession/paraphernalia charges. Not sales, not DUI. Giving naloxone is separately protected (Civil Code 1714.22)."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Pharmacists furnish under protocol.","medicaid_coverage_notes":"Medi-Cal covers ($0 copay).","typical_cost":"CalRx $17.50/twin-pack + shipping; retail OTC ~$45-65"},
      "community_programs":[
        {"name":"DHCS Naloxone Distribution Project","services":"Free bulk naloxone for qualifying organizations","website":"https://californiaopioidresponse.org"},
        {"name":"Santa Barbara County Opioid Safety Coalition","services":"Local distribution and training","website":"https://opioidsafetysb.org"}
      ],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/california"},{"name":"CalRx Naloxone","cost":"$17.50 per twin-pack + shipping","website":"https://calrxnaloxone.com"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy (ask for furnishing) or County Health Dept.","barriers_and_workarounds":"Cost is rarely the blocker here: CalRx ships a twin-pack for $17.50 plus shipping. NEXT Distro does not mail inside San Francisco."},
    "sources":["https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=11376.5","https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1714.22","https://www.dhcs.ca.gov/individuals/naloxone-distribution-project/","https://californiaopioidresponse.org/matproject/naloxone-distribution-project/","https://calrx.ca.gov/get-naloxone/","https://calrxnaloxone.com/","https://nextdistro.org/california"]
  },
  { "state":"Colorado","abbreviation":"CO","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Statewide Standing Order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller and victim from drug/paraphernalia possession if they stay at the scene and cooperate; also shields anyone who gives naloxone, even if expired, in good faith."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Dispense under standing order.","medicaid_coverage_notes":"Covered, no copay.","typical_cost":"OTC ~$45"},
      "community_programs":[
        {"name":"Denver Dept. of Public Health & Environment","services":"Naloxone at Denver libraries, the Wellness Winnie mobile unit, and syringe access sites","website":"https://denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Public-Health-Environment/Community-Behavioral-Health/Behavioral-Health-Support/Behavioral-Health-Initiatives/Overdose-Prevention/Overdose-Prevention-Resources-Training"},
        {"name":"Harm Reduction Action Center","services":"Syringe access and naloxone","website":"https://www.harmreductionactioncenter.org","phone":"303-572-7800"},
        {"name":"Denver Health Naloxone Vending Machines","services":"Free 24/7 vending machine outside Pavilion K on Denver Health's main campus; use the code shown on the machine","website":"https://www.denverhealth.org/news/2025/01/denver-health-introduces-naloxone-vending-machine"},
        {"name":"The Naloxone Project","services":"Free 24/7 vending machines outside 3 Denver police stations, no ID needed","website":"https://naloxoneproject.com"}
      ],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free (injectable)","website":"https://nextdistro.org/colorado"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy standing order or Harm Reduction Action Center.","barriers_and_workarounds":"Rural access limited; use mail programs."},
    "sources":["https://colorado.public.law/statutes/crs_18-1-711","https://colorado.public.law/statutes/crs_18-1-712","https://cdphe.colorado.gov/overdose-prevention/naloxone-standing-orders","https://denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Public-Health-Environment/Community-Behavioral-Health/Behavioral-Health-Support/Behavioral-Health-Initiatives/Overdose-Prevention/Overdose-Prevention-Resources-Training","https://www.harmreductionactioncenter.org","https://www.denverhealth.org/news/2025/01/denver-health-introduces-naloxone-vending-machine","https://naloxoneproject.com","https://nextdistro.org/colorado"]
  },
  { "state":"Connecticut","abbreviation":"CT","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Pharmacist Prescribing Protocol","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller, victim, and self-reporter from drug/paraphernalia arrest when seeking help in good faith; doesn't cover unrelated charges or an active warrant/search."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Certified pharmacists prescribe.","medicaid_coverage_notes":"Covered (HUSKY).","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"LiveLOUD Free Naloxone Locations","services":"List of places across Connecticut giving out free naloxone; call ahead to check hours and stock","website":"https://liveloud.org/stay-safe/get-free-naloxone/"},
        {"name":"Connecticut Harm Reduction Alliance","services":"Free naloxone and syringe services in Hartford and New Haven, plus mobile outreach","website":"https://www.ghhrc.org","phone":"860-263-8720"},
        {"name":"Regional Behavioral Health Action Organizations","services":"Free naloxone and training, by region","website":"https://portal.ct.gov/DMHAS/Commissions-Councils-Boards/Index/Regional-Behavioral-Health-Action-Organizations-RBHAOs"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/connecticut"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Free from a site on the LiveLOUD list, Connecticut Harm Reduction Alliance, or your regional behavioral health org (RBHAO). Also over the counter at most pharmacies.","barriers_and_workarounds":"Use DCP map to find certified pharmacists."},
    "sources":["https://codes.findlaw.com/ct/title-21a-consumer-protection/ct-gen-st-sect-21a-279.html","https://codes.findlaw.com/ct/title-21a-consumer-protection/ct-gen-st-sect-21a-267/","https://portal.ct.gov/dph/health-education-management--surveillance/the-office-of-injury-prevention/current-laws-related-to-opioids-overdose-prevention","https://portal.ct.gov/DCP/Drug-Control-Division/Drug-Control/Naloxone-Prescribing-Pharmacists-in-Connecticut","https://www.ghhrc.org/contact","https://portal.ct.gov/DMHAS/Programs-and-Services/Opioid-Treatment/Naloxone","https://liveloud.org/stay-safe/get-free-naloxone/","https://nextdistro.org/connecticut"]
  },
  { "state":"Delaware","abbreviation":"DE","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Standing Order / Community Access","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller + victim from arrest/prosecution for possession, paraphernalia, and other lower-level drug crimes (not class A, B, or C felonies). Caller must report in good faith and tell medics what was taken."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Dispense under standing order.","medicaid_coverage_notes":"Covered, no copay.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Delaware Division of Public Health (Help Is Here DE)","services":"Naloxone at community training events, Bridge Clinics, and statewide distribution days; free mail order via NEXT Distro partnership.","website":"https://www.helpisherede.com/addiction/harm-reduction/naloxone"},{"name":"Delaware Harm Reduction Vending Machines","services":"Free 24/7 naloxone and fentanyl test strips in Wilmington, Newark, Dover, Milford, and Georgetown; enter the ZIP code posted on the machine","website":"https://dhss.delaware.gov/dsamh/division-of-substance-abuse-and-mental-health/harm-reduction-vending-machines/"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/delaware"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Free 24/7 vending machine, pharmacy, or state mail program (free).","barriers_and_workarounds":"Training requirement (online video) for mail program."},
    "sources":["https://delcode.delaware.gov/title16/c047/sc04/","https://whyy.org/articles/delaware-law-grants-criminal-immunity-for-those-who-report-drug-overdoses/","https://www.helpisherede.com/addiction/harm-reduction/good-samaritan-law","https://dhss.delaware.gov/dsamh/division-of-substance-abuse-and-mental-health/harm-reduction-vending-machines/"]
  },
  { "state":"Florida","abbreviation":"FL","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Statewide Standing Order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller & victim from possession/paraphernalia arrest, plus probation and parole violations; not possession over 10 grams of certain drugs, distribution, or overdose-death charges."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Pharmacists dispense to anyone.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45-50"},
      "community_programs":[{"name":"iSave FL","services":"Statewide locator tool","website":"https://www.isavefl.com"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/florida"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy standing order or iSaveFL locator.","barriers_and_workarounds":"Cost if uninsured; use state program."},
    "sources":["https://www.leg.state.fl.us/Statutes/index.cfm?App_mode=Display_Statute&URL=0800-0899%2F0893%2FSections%2F0893.21.html","https://www.flsenate.gov/Laws/Statutes/2025/893.21","https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0800-0899/0893/Sections/0893.13.html"]
  },
  { "state":"Georgia","abbreviation":"GA","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Statewide Standing Order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller and victim from small-amount possession and paraphernalia charges, not trafficking. Caller should stay and help until medics arrive."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Pharmacists dispense to anyone.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[
        {"name":"Georgia Overdose Prevention","services":"Free kits by mail, plus a live map of 121+ pickup points statewide with 40+ open 24/7","website":"https://georgiaoverdoseprevention.org"},
        {"name":"Georgia Harm Reduction Coalition","services":"Free Narcan shipped to any Georgia county, plus community outreach","website":"https://georgiaharmreduction.org","phone":"404-817-9994"}
      ],
      "mail_based_programs":[{"name":"Georgia Overdose Prevention","cost":"Free","website":"https://georgiaoverdoseprevention.org/request-naloxone-kit/"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy, GA Overdose Prevention's naloxone map (24/7 kiosks), or their request form.","barriers_and_workarounds":"Rural access; use mail programs."},
    "sources":["https://dph.georgia.gov/stopopioidaddiction/what-you-need-know-about-opioids/naloxone","https://stoprxabuseinga.org/good-samaritan-911-fatal-overdose-prevention-law/","https://legalclarity.org/understanding-georgias-good-samaritan-law-and-its-protections/","https://www.atlantanewsfirst.com/2026/06/10/free-naloxone-map-across-state-unveiled-new-247-narcan-kiosk-opens-atlanta/","https://georgiaoverdoseprevention.org/request-naloxone-kit/","https://georgiaharmreduction.org"]
  },
  { "state":"Hawaii","abbreviation":"HI","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Pharmacist prescriptive authority","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller/victim from drug/paraphernalia possession charges and probation/parole violations. Selling and other charges are not covered."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Pharmacist prescriptive authority.","medicaid_coverage_notes":"Covered (QUEST).","typical_cost":"OTC ~$45-50"},
      "community_programs":[
        {"name":"Hawaii Health & Harm Reduction Center","services":"Free kits","website":"https://www.hhhrc.org","phone":"808-521-2437"},
        {"name":"Maui AIDS Foundation","services":"Distribution on Maui","website":"https://mauiaids.org/narcan-overdose-prevention/","phone":"808-242-4900"},
        {"name":"Kumukahi Health + Wellness","services":"Distribution on Hawaiʻi Island","website":"https://www.kumukahihealth.org/","phone":"808-982-8800"},
        {"name":"Hawaiʻi Island Fentanyl Task Force","services":"Vending machines, weekly pop-ups & distribution hubs across Hawaiʻi Island (Hilo, Kohala, Kamuela)","website":"https://www.hiftf.org/naloxone"}
      ],
      "mail_based_programs":[{"name":"Hawaii Health & Harm Reduction Center","cost":"Free (Kauai, Lanai, Molokai only)","website":"https://www.hhhrc.org/naloxone"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy, ~30 vending machines statewide, or HHHRC (pickup Oahu/Maui/Hawaii Island, mail to Kauai/Lanai/Molokai).","barriers_and_workarounds":"Mail only goes to Kauai, Lanai, and Molokai. On other islands use a vending machine or a pickup site."},
    "sources":["https://www.hhhrc.org/naloxone","https://health.hawaii.gov/harmreduction/for-providers/overdose-prevention-and-naloxone/","https://law.onecle.com/hawaii/title-19/329-43.6.html","https://www.kumukahihealth.org/"]
  },
  { "state":"Idaho","abbreviation":"ID","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Pharmacist prescriptive authority","good_samaritan_overdose_immunity":{"exists":true,"scope":"Caller and victim can't be charged or prosecuted for possession, use, or paraphernalia found because of the call. The law doesn't mention arrest, probation, or parole, and other charges still stand."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Pharmacist prescriptive authority.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Central District Health","services":"Free naloxone via walk-in \"Barney Box\" locations and free mail order (covers Ada, Boise, Elmore, and Valley counties)","website":"https://cdh.idaho.gov/support-programs/drug-overdose-prevention/","phone":"208-401-5104"},{"name":"Panhandle Health District","services":"Free Narcan at clinics, pharmacies, and two vending machines across North Idaho (Kootenai, Shoshone, Bonner, Boundary, and Benewah counties)","website":"https://panhandlehealthdistrict.org/behavioral-healthcare/opioid-use-prevention/","phone":"208-415-5100"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free (injectable or expired Narcan)","website":"https://nextdistro.org/idaho"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy, NEXT Distro mail, Central District Health (walk-in/mail, SW Idaho only), or Panhandle Health District (walk-in, North Idaho).","barriers_and_workarounds":"IHRP closed in 2024; NEXT Distro mail, CDH (SW Idaho), or Panhandle Health (North Idaho) fill the gap."},
    "sources":["https://legislature.idaho.gov/statutesrules/idstat/Title37/T37CH27/SECT37-2739C/","https://codes.findlaw.com/id/title-37-food-drugs-and-oil/id-st-sect-37-2739c/","https://blog.idahoreports.idahoptv.org/2024/06/04/jfac-hears-update-on-harm-reduction-project-investigation/","https://www.boisestatepublicradio.org/politics-government/2024-06-05/jfac-idaho-needle-exchange-investigation","https://cdh.idaho.gov/news/cdh-and-health-care-partners-providing-free-naloxone-distribution/","https://cdh.idaho.gov/support-programs/drug-overdose-prevention/","https://panhandlehealthdistrict.org/behavioral-healthcare/opioid-use-prevention/","https://nextdistro.org/idaho","https://healthandwelfare.idaho.gov/services-programs/behavioral-health/naloxone-information"]
  },
  { "state":"Illinois","abbreviation":"IL","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Real arrest immunity, not just a trial defense -- protects caller & victim for possession, paraphernalia, and small-quantity delivery. Not if police already had cause to detain or search you before the call."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Statewide Standing Order.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Chicago Recovery Alliance","services":"Free naloxone and outreach","website":"https://anypositivechange.org","phone":"773-367-3771"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free (injectable or expired Narcan)","website":"https://nextdistro.org/illinois"},{"name":"Live4Lali","cost":"Free","website":"https://live4lali.org/our-programs/harmreductionoutreach/","phone":"224-297-4393"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy, free machines at 6 CTA stations, CRA vans (Chicago, weekdays), or Live4Lali by mail.","barriers_and_workarounds":"Quantity limits in immunity law."},
    "sources":["https://dph.illinois.gov/topics-services/opioids/overdose-reversal/standardized-procedure.html","https://www.dhs.state.il.us/page.aspx?item=58142","https://nextdistro.org/illinois","https://anypositivechange.org","https://www.transitchicago.com/naloxone/","https://www.illinoisharmreduction.org/end-criminalization","https://www.ilga.gov/legislation/ilcs/fulltext.asp?DocName=072005700K414"]
  },
  { "state":"Indiana","abbreviation":"IN","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Aaron's Law / standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects only the person who gives the naloxone, not the overdose victim -- must have gotten it legally, call 911, give your name, stay on scene, and cooperate with police."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Aaron's Law / Standing Order.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"OptIN Registry","services":"Statewide provider locator","website":"https://optin.in.gov"},{"name":"Overdose Lifeline","services":"Free naloxone via 24/7 public NaloxBoxes, vending machines, and a mail-request form; partners with IDOH to supply local health departments statewide","website":"https://www.overdoselifeline.org/naloxone-indiana-distribution/"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/indiana"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"OptIN.in.gov locator or NaloxBoxes.","barriers_and_workarounds":"Rural access; check NaloxBox locations."},
    "sources":["https://www.overdoselifeline.org/naloxone-indiana-distribution/","https://optin.in.gov","https://www.in.gov/health/overdose-prevention/naloxone/","https://codes.findlaw.com/in/title-16-health/in-code-sect-16-42-27-2/","https://www.in.gov/health/overdose-prevention/files/Aarons-Law-Primer.pdf"]
  },
  { "state":"Iowa","abbreviation":"IA","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects the first person to report and the person overdosing from possession, paraphernalia, and not-for-profit sharing charges based on evidence found because of the call. The reporter must give their name and contact info, stay, and cooperate. Each person can use it only once. Other crimes are not covered."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Statewide standing order.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Iowa HHS Naloxone Distribution Sites","services":"State list of community sites handing out free naloxone","website":"https://hhs.iowa.gov/health-prevention/addiction-substance-use-disorders/medications-addiction-treatment/naloxone-distribution-sites"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free (injectable or expired Narcan)","website":"https://nextdistro.org/iowa"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"State TeleNaloxone mail program ENDED Sept 2024. Since June 2026, participating pharmacies hand out free HHS-paid Narcan (via Narcan Direct). Find them, plus community orgs and vending machines, via https://www.naloxoneiowa.org","barriers_and_workarounds":"No state mail program anymore; Good Samaritan immunity is one-time-only."},
    "sources":["https://www.naloxoneiowa.org/","https://hhs.iowa.gov/health-prevention/addiction-substance-use-disorders/medications-addiction-treatment/naloxone","https://hhs.iowa.gov/health-prevention/addiction-substance-use-disorders/medications-addiction-treatment/naloxone-distribution-sites","https://www.legis.iowa.gov/docs/code/124.418.pdf","https://www.iarx.org/naloxone"]
  },
  { "state":"Kansas","abbreviation":"KS","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Statewide pharmacy protocol","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects the caller, anyone helping, and the person overdosing from prosecution for possession and personal-use paraphernalia if they cooperate. Callers and helpers must also give their full name and stay until EMS and police arrive. Does not cover dealing amounts, parole or probation violations, or help sought during a warrant or lawful search."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Statewide protocol.","medicaid_coverage_notes":"Covered (no copay).","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"DCCCA Naloxone Program","services":"Free kits by mail","website":"https://www.dccca.org/program/kansas-naloxone-program/"}],
      "mail_based_programs":[{"name":"DCCCA","cost":"Free","website":"https://www.dccca.org/naloxone-kit-request-form/"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Free kits and test strips mailed by DCCCA (dccca.org/naloxone), or any pharmacy. DCCCA also stocks free vending machines in 8 cities.","barriers_and_workarounds":"The 2024 immunity law has low awareness and does not cover parole or probation violations."},
    "sources":["https://www.dccca.org/naloxone/","https://ksrevisor.gov/statutes/chapters/ch22/022_023_0012.html","https://www.kslegislature.gov/li_2024/b2023_24/measures/documents/sb419_enrolled.pdf","https://www.sunflowerhealthplan.com/members/medicaid/benefits-services/co-pays.html"]
  },
  { "state":"Kentucky","abbreviation":"KY","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Pharmacy protocol","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller and person overdosing from possession/paraphernalia charges, and since 2024 from the manslaughter and trafficking charges for giving or selling fentanyl that causes a death, if the caller stays until help arrives. Does not cover other crimes. Calling during a warrant or lawful search does not count as good faith."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Pharmacy protocol.","medicaid_coverage_notes":"Covered; 2 kits per 30 days.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Find Naloxone Now KY","services":"Statewide locator","website":"https://findnaloxone.ky.gov"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/kentucky"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"findnaloxone.ky.gov locator or Pharmacy.","barriers_and_workarounds":"Rural access; use NEXT Distro."},
    "sources":["https://findnaloxone.ky.gov","https://nextdistro.org/kentucky","https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=55441"]
  },
  { "state":"Louisiana","abbreviation":"LA","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller and person overdosing from possession/paraphernalia charges, pretrial, probation, and parole violations, and civil forfeiture tied to the incident. Does not cover other offenses."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Statewide standing order.","medicaid_coverage_notes":"Covered; free or low cost.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Louisiana Health Hub","services":"Statewide opioid response hub","website":"https://louisianahealthhub.org/oprh/"}],
      "mail_based_programs":[{"name":"NEXT Distro / Trystereo","cost":"Free","website":"https://nextdistro.org/louisiana"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy or NEXT Distro/Trystereo.","barriers_and_workarounds":"Cost minimized by Medicaid/Free programs."},
    "sources":["https://trystereo.org/overdose-prevention/","https://nextdistro.org/louisiana","https://ldh.la.gov/assets/HealthyLa/Pharmacy/NaloxoneStandingOrder.pdf","https://legis.la.gov/Legis/Law.aspx?d=919601"]
  },
  { "state":"Maine","abbreviation":"ME","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Pharmacist prescriptive authority","good_samaritan_overdose_immunity":{"exists":true,"scope":"Broad: covers most crimes when you seek help, not just drug charges (excludes violent and sex crimes, crimes against kids, OUI). Tell 911 you suspect an overdose."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Pharmacists can prescribe it; a standing order covers MaineCare members.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Maine Access Points","services":"Free kits and training","website":"https://www.maineaccesspoints.org/naloxone","phone":"207-319-8284"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free (injectable)","website":"https://nextdistro.org/maine"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Maine Access Points or Pharmacy.","barriers_and_workarounds":"Rural geography; use MAP tiered network."},
    "sources":["https://www.maineaccesspoints.org/naloxone","https://getmainenaloxone.org/end-user/","https://nextdistro.org/maine","https://legislature.maine.gov/statutes/17-a/title17-Asec1111-B.html","https://legislature.maine.gov/legis/statutes/22/title22sec2353.html"]
  },
  { "state":"Maryland","abbreviation":"MD","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller/victim from possession/paraphernalia charges and probation/parole violations; felonies excluded."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Statewide standing order.","medicaid_coverage_notes":"Covered, $1 copay.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Staying Alive (Baltimore)","services":"Free kits","website":"https://www.baltimorecity.gov/health/our-work/staying-alive-drug-overdose-response-program"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/maryland"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy or NEXT Distro.","barriers_and_workarounds":"Urban/Rural divide; mail order available."},
    "sources":["https://health.maryland.gov/pha/NALOXONE/Pages/Home.aspx","https://stopoverdose.maryland.gov/naloxone/","https://nextdistro.org/maryland"]
  },
  { "state":"Massachusetts","abbreviation":"MA","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller and victim from possession charges plus probation, pretrial, and parole violations; not trafficking or distribution."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Statewide standing order.","medicaid_coverage_notes":"MassHealth: $0 copay.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Community Naloxone Program","services":"Free state naloxone for community groups to hand out (not for individual orders)","website":"https://www.mass.gov/info-details/community-naloxone-program-cnp"},{"name":"Naloxone Program Locator","services":"State map of local naloxone programs with hours and contact info","website":"https://www.mass.gov/info-details/naloxone-program-locator"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free (injectable or expired Narcan)","website":"https://nextdistro.org/massachusetts"},{"name":"You Can","cost":"Free","website":"https://store.youcan.info/"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy (no Rx) or free by mail (You Can / NEXT Distro).","barriers_and_workarounds":"Private-insurance copays; free mail (You Can / NEXT Distro) sidesteps it."},
    "sources":["https://www.mass.gov/info-details/where-to-get-naloxone-in-massachusetts","https://www.mass.gov/info-details/community-naloxone-program-cnp","https://nextdistro.org/massachusetts","https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXV/Chapter94C/Section34A"]
  },
  { "state":"Michigan","abbreviation":"MI","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller and victim from drug possession charges, personal-use amounts only."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Standing order.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"MDHHS local offices","services":"Free kits during business hours, while supplies last","website":"https://www.michigan.gov/mdhhs/inside-mdhhs/newsroom/2026/03/05/naloxone"},{"name":"Naloxone Direct Portal","services":"Free bulk shipping for organizations","website":"https://www.michigan.gov/opioids/find-help/naloxone-page"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/michigan"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Your local MDHHS office (free kits), any pharmacy, or NEXT Distro.","barriers_and_workarounds":"Rural access; mail order is key."},
    "sources":["https://www.michigan.gov/opioids","https://nextdistro.org/michigan","https://www.michigan.gov/mdhhs/inside-mdhhs/newsroom/2026/03/05/naloxone"]
  },
  { "state":"Minnesota","abbreviation":"MN","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Statewide protocol","good_samaritan_overdose_immunity":{"exists":true,"scope":"Steve's Law: protects the caller from certain possession, sharing, and use charges, and the person overdosing from certain possession and paraphernalia charges. The caller must give their name and contact info, stay until help arrives, and cooperate. The person overdosing does not have to meet those conditions. Other crimes are not covered."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Protocol.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Minnesota Naloxone Finder (Know the Dangers)","services":"State-backed map of places to get naloxone, many of them free","website":"https://knowthedangers.com/naloxone-finder/"},
        {"name":"Harm Reduction Sisters","services":"Free kits in Duluth","website":"https://www.harmreductionsisters.org/"},
        {"name":"Indigenous Peoples Task Force","services":"Culturally specific outreach","website":"https://indigenouspeoplestf.org/programs/narcan/","phone":"612-870-1723"}
      ],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/minnesota"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Look up a spot near you at https://knowthedangers.com/naloxone-finder/ or ask at a pharmacy.","barriers_and_workarounds":"Rural north; use mail order."},
    "sources":["https://steverummlerhopenetwork.org/what-we-do/naloxone-access-points/","https://www.health.state.mn.us/communities/overdose/index.html","https://nextdistro.org/minnesota","https://www.revisor.mn.gov/statutes/cite/604A.05"]
  },
  { "state":"Mississippi","abbreviation":"MS","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Standing order (voluntary pharmacy participation)","good_samaritan_overdose_immunity":{"exists":true,"scope":"Narrow: covers caller and person overdosing for small-amount possession and paraphernalia only. Larger amounts, distribution, and trafficking are not covered."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Standing order (voluntary participation).","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"MS Harm Reduction","services":"Outreach, education, and free naloxone distribution","website":"https://msharmreduction.org","phone":"601-613-7017"},{"name":"Stand Up Mississippi","services":"Free naloxone locator via regional mental health centers","website":"https://standupms.org/naloxone/","phone":"601-359-1288"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/mississippi"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"NEXT Distro, MS Harm Reduction, or MSDH free mail (form + short video). If the MSDH form won't load, use NEXT Distro.","barriers_and_workarounds":"Pharmacy refusal common; mail order reliable."},
    "sources":["https://msdh.ms.gov/programs-services/health-and-safety/opioids-substance-abuse/what-to-do-in-case-of-an-overdose","https://msharmreduction.org/","https://nextdistro.org/mississippi","https://odfree.org/prevention/","https://codes.findlaw.com/ms/title-41-public-health/ms-code-sect-41-29-149-1/"]
  },
  { "state":"Missouri","abbreviation":"MO","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller and person overdosing from possession and paraphernalia charges when they seek help. Does not cover distribution or outstanding warrants."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Statewide standing order.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Missouri Network","services":"Harm reduction and statewide naloxone by mail","website":"https://www.monetwork.org","phone":"844-732-3587"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/missouri"},{"name":"Get MO Naloxone","cost":"Free","website":"https://getmissourinaloxone.com/"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"MoNetwork (free mail) or any pharmacy. GetMissouriNaloxone.com's request form is closed until January 4, 2027.","barriers_and_workarounds":"Rural stigma; mail order recommended."},
    "sources":["https://getmissourinaloxone.com/","https://nextdistro.org/missouri","https://time2actmissouri.com/naloxone","https://pr.mo.gov/pharmacists-naloxone.asp","https://revisor.mo.gov/main/OneSection.aspx?section=195.205"]
  },
  { "state":"Montana","abbreviation":"MT","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects good-faith callers and the person overdosing from possession and paraphernalia charges when the evidence came from the overdose or the call for help. Probation, parole, or pretrial release cannot be revoked over those either. Does not cover distribution or other crimes."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Statewide standing order.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Open Aid Alliance","services":"Harm reduction services","website":"https://www.openaidalliance.org/","phone":"406-543-4770"}],
      "mail_based_programs":[{"name":"Open Aid Alliance / NEXT Distro","cost":"Free","website":"https://www.openaidalliance.org/savealife/"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Open Aid Alliance (mail or in-person).","barriers_and_workarounds":"Geography; mail order essential."},
    "sources":["https://www.openaidalliance.org/savealife/","https://nextdistro.org/montana","https://mca.legmt.gov/bills/mca/title_0500/chapter_0320/part_0060/section_0090/0500-0320-0060-0090.html","https://npin.cdc.gov/organization/open-aid-alliance"]
  },
  { "state":"Nebraska","abbreviation":"NE","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Immunity for caller and victim from drug-possession charges (narrow: only those offenses, not homicide or others). Caller must stay on scene and cooperate."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Standing order.","medicaid_coverage_notes":"Covered.","typical_cost":"Free at participating pharmacies (StopODNE); OTC ~$45 elsewhere"},
      "community_programs":[{"name":"Stop Overdose Nebraska","services":"Free pharmacy locator","website":"https://stopodne.com/"}],
      "mail_based_programs":[{"name":"Stop Overdose Nebraska","cost":"Free (1 box per order)","website":"https://stopodne.com/order-narcan/"},{"name":"NEXT Distro","cost":"Free (injectable or expired Narcan)","website":"https://nextdistro.org/nebraska"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"StopODNE.com locator for free NARCAN at participating pharmacies. Can't get to one? They mail a free box to any Nebraska address (7-10 business days).","barriers_and_workarounds":"Rural awareness; use StopODNE map or order by mail."},
    "sources":["https://stopodne.com/","https://stopodne.com/order-narcan/","https://www.npharm.org/ne-narcanprogram","https://dhhs.ne.gov/Pages/State-Opioid-Response.aspx","https://nebraskalegislature.gov/laws/statutes.php?statute=28-472"]
  },
  { "state":"Nevada","abbreviation":"NV","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Immunity for possession/use."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Standing order.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Trac-B Exchange","services":"Harm reduction vending machines","website":"https://www.tracbexchange.com/","phone":"702-840-6693"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/nevada"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Trac-B vending machines (Vegas) or Pharmacy.","barriers_and_workarounds":"Rural isolation; mail order needed."},
    "sources":["https://nextdistro.org/nevada","https://www.leg.state.nv.us/nrs/NRS-453C.html","https://www.tracbexchange.com/"]
  },
  { "state":"New Hampshire","abbreviation":"NH","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller and person overdosing from arrest and charges for drug possession found because of the call. Possession only, not selling."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Standing order.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"The Doorway NH","services":"Regional access hubs","website":"https://www.thedoorway.nh.gov/","phone":"211"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free (injectable or expired Narcan)","website":"https://nextdistro.org/newhampshire"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Call 2-1-1 or visit Doorway hub.","barriers_and_workarounds":"Travel to hubs; mail order backup."},
    "sources":["https://www.thedoorway.nh.gov/","https://www.nhhrc.org/nhssps","https://nextdistro.org/newhampshire","https://gc.nh.gov/rsa/html/xxx/318-b/318-B-28-b.htm"]
  },
  { "state":"New Jersey","abbreviation":"NJ","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Standing order / Naloxone365","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller and person overdosing from arrest and charges for drug use, possession, and paraphernalia found because of the call, and from losing parole or probation over those alone. Not selling or other crimes."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Standing order / Naloxone365.","medicaid_coverage_notes":"Covered.","typical_cost":"Free (Naloxone365)"},
      "community_programs":[{"name":"NJ Harm Reduction Coalition","services":"Hotline and mail-based supply","website":"https://njharmreduction.org/","phone":"1-877-462-7226"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/newjersey"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Naloxone365 Pharmacy (Free) or NJHRC.","barriers_and_workarounds":"Excellent access via Naloxone365."},
    "sources":["https://www.nj.gov/humanservices/stopoverdoses/","https://njharmreduction.org","https://nextdistro.org/newjersey","https://law.justia.com/codes/new-jersey/title-2c/section-2c-35-30/","https://law.justia.com/codes/new-jersey/title-2c/section-2c-35-31/"]
  },
  { "state":"New Mexico","abbreviation":"NM","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller and person overdosing from arrest and charges for drug possession and paraphernalia, and from probation, parole, or restraining order violations, if the evidence came from the call for help. Not selling."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Standing order.","medicaid_coverage_notes":"Covered (no copay).","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"CORE Program","services":"Free virtual training; ask for naloxone when you register and it's mailed after you finish","website":"https://www.doseofreality.com/naloxone-narcan/","phone":"505-925-1116"},{"name":"NM Health Care Authority Vending Machines","services":"Free naloxone machines in Albuquerque, Carlsbad, Espanola, Farmington, Hobbs, Las Cruces, Las Vegas, Ruidoso, Santa Fe, and Taos","website":"https://www.doseofreality.com/naloxone-narcan/"}],
      "mail_based_programs":[{"name":"NM Dept of Health Harm Reduction","cost":"Free","website":"https://www.nmharmreduction.org/naloxone-saves/"},{"name":"NEXT Distro","cost":"Free (injectable or expired Narcan)","website":"https://nextdistro.org/newmexico"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Order free by mail from NMDOH, or any pharmacy.","barriers_and_workarounds":"Rural access; NMDOH mails two free boxes to any address."},
    "sources":["https://www.nmharmreduction.org/naloxone-saves/","https://www.nmhealth.org/about/phd/idb/hrp/","https://nextdistro.org/newmexico","https://www.doseofreality.com/naloxone-narcan/","https://law.justia.com/codes/new-mexico/chapter-30/article-31/section-30-31-27-1/"]
  },
  { "state":"New York","abbreviation":"NY","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects helper/victim from possession charges."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Statewide standing order.","medicaid_coverage_notes":"Covered; N-CAP knocks up to $40 off a pharmacy copay (no enrollment).","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"OEND Programs","services":"Free kits and training","website":"https://www.nyoverdose.org/"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/newyork"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy or Registered OEND Program.","barriers_and_workarounds":"Cost; use OEND or Medicaid."},
    "sources":["https://www.nyc.gov/site/doh/health/health-topics/naloxone.page","https://www.health.ny.gov/diseases/aids/general/opioid_overdose_prevention/","https://nextdistro.org/newyork"]
  },
  { "state":"North Carolina","abbreviation":"NC","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller and person overdosing from small-amount possession and paraphernalia charges, but only if the caller believes they're the first to call 911 and gives their name. Does not apply during a warrant arrest or search."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Statewide standing order.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"NC Harm Reduction Coalition","services":"Free kits","website":"https://www.nchrc.org","phone":"336-543-8050"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free (injectable)","website":"https://nextdistro.org/northcarolina"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"NCHRC or Pharmacy.","barriers_and_workarounds":"Rural access; NCHRC has wide reach."},
    "sources":["https://naloxonesaves-nc.org/","https://www.nchrc.org","https://nextdistro.org/ncgate","https://www.ncdhhs.gov/about/department-initiatives/overdose-epidemic/syringe-and-naloxone-access","https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_90/GS_90-96.2.html"]
  },
  { "state":"North Dakota","abbreviation":"ND","last_updated":"2026-12-25",
    "legal_framework":{"naloxone_legal_status":"Pharmacist prescriptive authority","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller and person overdosing from drug possession, paraphernalia, and sharing charges, if the caller stays on scene until help arrives and cooperates. Does not apply during a warrant arrest or search."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Pharmacist authority.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[
        {"name":"ND HHS Opioid Response","services":"Free kits by request","website":"https://www.hhs.nd.gov/opioids","phone":"701-328-8920"},
        {"name":"Bismarck-Burleigh Public Health","services":"Free training","phone":"701-355-1540"}
      ],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/northdakota"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Call ND HHS for mail or Pharmacy.","barriers_and_workarounds":"Rural sparse population; mail order key."},
    "sources":["https://www.hhs.nd.gov/opioids","https://nextdistro.org/northdakota","https://ndlegis.gov/cencode/t19c03-1.pdf"]
  },
  { "state":"Ohio","abbreviation":"OH","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"No prescription needed (pharmacy protocol)","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects seeker, helper, victim from minor possession. Can only be used twice; you must get a treatment screening and referral within 30 days."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Pharmacy protocol, no prescription.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Project DAWN","services":"Free statewide distribution","website":"https://odh.ohio.gov/know-our-programs/project-dawn/"}],
      "mail_based_programs":[{"name":"Harm Reduction Ohio","cost":"Free","website":"https://nextdistro.org/hro"},{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/ohio"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Project DAWN site or Pharmacy.","barriers_and_workarounds":"Project DAWN is very widespread."},
    "sources":["https://odh.ohio.gov/know-our-programs/project-dawn/","https://odh.ohio.gov/know-our-programs/oh-against-od/good-samaritan-law/call-no-matter-what","https://www.pharmacy.ohio.gov/naloxone","https://www.harmreductionohio.org/order-naloxone-free-from-harm-reduction-ohio/","https://nextdistro.org/ohio"]
  },
  { "state":"Oklahoma","abbreviation":"OK","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Pharmacist prescriptive authority","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects helper only (not victim)."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Pharmacist authority.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[
        {"name":"OK I'm Ready","services":"Free mail-order naloxone (shipping delayed as of Dec 2026), plus a list of pick-up locations (fentanyl test strips are no longer mailed, but sold OTC)","website":"https://okimready.org/overdose/"},
        {"name":"ODMHSAS Prevention","services":"Statewide prevention services"}
      ],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/oklahoma"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"The state's naloxone vending machines are gone (canceled late 2024); a handful of communities run their own now. Order free Narcan by mail at https://okimready.org (test strips no longer mailed) or https://nextdistro.org/oklahoma. OK I'm Ready mail is delayed right now, so if you need it soon use their pick-up locations or a pharmacy.","barriers_and_workarounds":"Victim not protected by Good Samaritan law; mail order is the main free channel, but OK I'm Ready shipping is delayed with no restart date."},
    "sources":["https://okimready.org/","https://okimready.org/overdose/","https://nextdistro.org/oklahoma","https://oklahoma.gov/health/health-education/injury-prevention-service/drug-overdose/opioid-overdose/naloxone.html"]
  },
  { "state":"Oregon","abbreviation":"OR","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Pharmacist prescribing","good_samaritan_overdose_immunity":{"exists":true,"scope":"Protects caller and victim."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Pharmacist prescribing.","medicaid_coverage_notes":"Covered (OHP free).","typical_cost":"OTC ~$45"},
      "community_programs":[
        {"name":"Save Lives Oregon","services":"Free naloxone and supplies for eligible organizations (not individuals)","website":"https://www.savelivesoregon.org"},
        {"name":"County health departments","services":"Free distribution","website":"https://multco.us/info/overdose-prevention"}
      ],
      "mail_based_programs":[{"name":"Just in Case Oregon","cost":"Free","website":"https://justincaseoregon.org/"},{"name":"NEXT Distro / Project RED","cost":"Free","website":"https://nextdistro.org/oregon"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Order it free by mail at justincaseoregon.org (no ID or insurance needed), or get it at a pharmacy (OHP free) or county health.","barriers_and_workarounds":"Cost if uninsured; Just in Case Oregon mails it free anywhere in the state."},
    "sources":["https://www.savelivesoregon.org/","https://www.oregon.gov/oha/ph/preventionwellness/substanceuse/opioids/pages/reverseoverdose.aspx","https://justincaseoregon.org/","https://www.oregon.gov/oha/ph/preventionwellness/substanceuse/opioids/pages/get-help.aspx","https://www.oregon.gov/oha/ph/preventionwellness/substanceuse/opioids/pages/partner-resources.aspx"]
  },
  { "state":"Pennsylvania","abbreviation":"PA","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Limited immunity from charge and prosecution for personal-use drug possession, paraphernalia, and some probation/parole violations when someone in good faith reports an overdose, reasonably believes an overdose is occurring, stays with the victim, and cooperates with responders; the victim's immunity is contingent on the caller qualifying."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Statewide standing order and OTC. Pharmacies dispense under the standing order or sell it over the counter, and the standing order can be used for insurance coverage.","medicaid_coverage_notes":"Covered. PA Medical Assistance (fee-for-service and managed care) pays with no prior authorization and no quantity limit when billed under the standing order.","typical_cost":"OTC ~$40-50 cash for a two-dose box; often ~$44 with a GoodRx-style discount."},
      "community_programs":[{"name":"Prevention Point Pittsburgh","services":"Mail-to-home kits","website":"https://pppgh.org","phone":"412-247-3404"}],
      "mail_based_programs":[{"name":"NEXT Distro / PPP","cost":"Free","website":"https://nextdistro.org/pennsylvania"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Walk into a participating pharmacy and use the statewide standing order or buy OTC; request a free kit via the statewide Mail-to-Home Naloxone Program operated with Prevention Point Pittsburgh and NEXT Distro; or obtain no-cost naloxone from local Overdose Prevention Program and other community partners.","barriers_and_workarounds":"Immunity rules are conditional and can be confusing (contingent on caller behavior and covering only some offenses), not all pharmacies stock or actively promote naloxone, and people may face stigma or uncertainty about when they are legally protected."},
    "sources":["https://www.pa.gov/agencies/health/programs/opioids/naloxone","https://www.pa.gov/services/ddap/get-overdose-prevention-supplies-for-individuals","https://nextdistro.org/pachoice"]
  },
  { "state":"Rhode Island","abbreviation":"RI","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Collaborative practice agreement","good_samaritan_overdose_immunity":{"exists":true,"scope":"Comprehensive protection."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Collaborative practice.","medicaid_coverage_notes":"Fully covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Project Weber/RENEW","services":"Drop-in centers (Providence, Pawtucket, Kennedy Plaza) with free naloxone, syringe exchange, and fentanyl test strips","website":"https://weberrenew.org","phone":"401-383-4888"}],
      "mail_based_programs":[{"name":"Prevent Overdose RI","cost":"Free","website":"https://preventoverdoseri.org/get-naloxone/"},{"name":"URI Community First Responder","cost":"Free","website":"https://web.uri.edu/pharmacy/community-first-responder-program/"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy, or free by mail from Prevent Overdose RI or the URI program.","barriers_and_workarounds":"Excellent access state."},
    "sources":["https://preventoverdoseri.org/get-naloxone/","https://poniri.org/","https://nextdistro.org/rhodeisland"]
  },
  { "state":"South Carolina","abbreviation":"SC","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Joint protocol","good_samaritan_overdose_immunity":{"exists":true,"scope":"Caller protected only if reasonably first (give name, stay); victim separately immune."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Joint Protocol.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"SC BHDD Community Naloxone Distributors (formerly DAODAS)","services":"Free kits through community distributor organizations statewide","website":"https://bhdd.sc.gov/office-substance-use-services/services/prevention/overdose-death-prevention"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free (injectable or expired Narcan)","website":"https://nextdistro.org/southcarolina"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Community Distributor or Pharmacy.","barriers_and_workarounds":"First caller limit; community dist. advised."},
    "sources":["https://dph.sc.gov/diseases-conditions/substance-use-prevention-resources/naloxone-distribution-and-opioid-overdose","https://bhdd.sc.gov/office-substance-use-services/services/prevention/overdose-death-prevention","https://nextdistro.org/southcarolina"]
  },
  { "state":"South Dakota","abbreviation":"SD","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Caller (if they stay and cooperate) and the person overdosing (no matter who called) are immune from possession/use charges, but only for evidence found because of the call, and only once per person, ever (SDCL 34-20A-110, -111, -113)."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Statewide standing order.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"SD Dept of Health","services":"Free kits to organizations","website":"https://doh.sd.gov/healthcare-professionals/ems-trauma-program/sd-naloxone-project/"},{"name":"Emily's Hope PORT","services":"Free naloxone + test strips and peer support for overdose survivors (9 eastern SD counties)","website":"https://emilyshope.charity/our-impact/port/","phone":"605-215-0654"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free (injectable or expired Narcan)","website":"https://nextdistro.org/southdakota"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy, NEXT Distro by mail, or call the SD Opioid Resource Hotline (1-800-920-4343, or text OPIOID to 898211).","barriers_and_workarounds":"Immunity is one-time-only per person; mail order preferred."},
    "sources":["https://doh.sd.gov/healthcare-professionals/ems-trauma-program/sd-naloxone-project/","https://doh.sd.gov/licensing-and-records/boards/pharmacy/naloxone-standing-order/","https://nextdistro.org/southdakota","https://sdlegislature.gov/api/Statutes/34-20A.html"]
  },
  { "state":"Tennessee","abbreviation":"TN","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Caller and person overdosing are immune from simple-possession charges; civil immunity for administering naloxone. No training required."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Standing order.","medicaid_coverage_notes":"TennCare covers up to 2 naloxone products/month, max $5 copay.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"TN Save a Life (ROPS)","services":"Free naloxone training + distribution via Regional Overdose Prevention Specialists","website":"https://www.tn.gov/behavioral-health/substance-abuse-services/prevention/rops.html"},{"name":"Hellbender Harm Reduction","services":"Free NARCAN by mail (NEXT Distro's Tennessee fulfillment partner)","website":"https://www.hellbenderharmreduction.org/"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/tennessee"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy (no Rx) or a Regional Overdose Prevention Specialist (ROPS). NEXT Distro mails it free through Hellbender Harm Reduction.","barriers_and_workarounds":"Rural access is the main gap; ROPS, pharmacies, and mail order all help."},
    "sources":["https://www.tn.gov/behavioral-health/substance-abuse-services/prevention/rops.html","https://nextdistro.org/tennessee","https://www.hellbenderharmreduction.org/","https://law.justia.com/codes/tennessee/title-63/chapter-1/part-1/section-63-1-156/"]
  },
  { "state":"Texas","abbreviation":"TX","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Weak: a defense (not immunity) for the first caller on small possession, and it cannot be reused within 18 months. Administering naloxone is separately shielded."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Standing order.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Texas Targeted Opioid Response","services":"Community distribution","website":"https://txopioidresponse.org/"},{"name":"Naloxone Texas","services":"Free naloxone + training, mail order, 10 regional hubs","website":"https://naloxonetexas.com/"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/texas"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"More Narcan Please shut down Feb 2024. Free mail + 10 regional hubs now at Naloxone Texas (naloxonetexas.com), or pharmacy standing order.","barriers_and_workarounds":"Weak immunity; cost barriers."},
    "sources":["https://naloxonetexas.com/","https://nextdistro.org/texas","https://bewelltexas.org","https://www.texastribune.org/2024/05/30/texas-hhsc-narcan-distribution/"]
  },
  { "state":"Utah","abbreviation":"UT","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Limited: an affirmative defense for certain possession/paraphernalia charges when someone reports an overdose, stays, and cooperates; not blanket immunity from arrest or all charges."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Statewide standing order plus OTC. Pharmacists dispense under the standing order, and Narcan is also sold over the counter.","medicaid_coverage_notes":"Covered. Utah Medicaid covers all opioid antagonists under the standing order with no prior authorization.","typical_cost":"OTC ~$45 (varies $35-50)"},
      "community_programs":[{"name":"Stop the Opidemic","services":"Training and ordering","website":"https://opidemic.utah.gov/"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/utah"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Pharmacy (standing order or OTC) or free kits from sites listed on Stop the Opidemic and UtahNaloxone.org (health departments, libraries, community partners)","barriers_and_workarounds":"Rural pharmacy access; out-of-pocket cost for uninsured people; variable pharmacy stocking; confusion about legal protections and OTC vs prescription routes."},
    "sources":["https://opidemic.utah.gov/","https://www.utahnaloxone.org/","https://nextdistro.org/utah"]
  },
  { "state":"Vermont","abbreviation":"VT","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"18 V.S.A. 4254: caller and victim protected from arrest and prosecution for drug possession and related violations."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Statewide standing order.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Vermont Dept. of Health","services":"Free distribution","website":"https://www.healthvermont.gov/alcohol-drugs/overdose-response/respond-overdose"}],
      "mail_based_programs":[{"name":"UVM Community First Responder Program","cost":"Free","website":"https://www.uvm.edu/extension/community-first-responder-program"},{"name":"VADIC Overdose Prevention Kit","cost":"Free","website":"https://vadic.vthelplink.org/overdose-prevention-kit.html"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Order a free kit (no training needed) from VADIC at vthelplink.org, complete the UVM Community First Responder training for a mailed kit, or ask any pharmacy.","barriers_and_workarounds":"Strong laws aid access."},
    "sources":["https://www.healthvermont.gov/alcohol-drugs/overdose-response/respond-overdose","https://www.uvm.edu/extension/community-first-responder-program","https://vadic.vthelplink.org/overdose-prevention-kit.html","https://legislature.vermont.gov/statutes/section/18/084/04254"]
  },
  { "state":"Virginia","abbreviation":"VA","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Good-faith callers, the person overdosing, and people giving care while someone else seeks help cannot be arrested or prosecuted for possession, paraphernalia, or public intoxication found because of it. You must stay until police respond and identify yourself to the officer. Bail, probation, or parole cannot be revoked for it. Does not apply during a lawful search or arrest, or to offenses the law does not list, such as distribution."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Statewide standing order.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[
        {"name":"Virginia Dept. of Health","services":"Community distribution","website":"https://www.vdh.virginia.gov/naloxone/"},
        {"name":"LENOWISCO Harm Reduction","services":"Southwest VA outreach","website":"https://www.vdh.virginia.gov/lenowisco/harm-reduction/","phone":"276-298-6657"},
        {"name":"Virginia Harm Reduction Coalition","services":"Naloxone vending boxes and outreach distribution (Roanoke, Martinsville, Henry County)","website":"https://therc.vdh.virginia.gov/search/754392f9-c924-5e4d-a6d8-70232064e385","phone":"540-541-2022"}
      ],
      "mail_based_programs":[{"name":"NEXT Distro / Chris Atwood Foundation","cost":"Free","website":"https://nextdistro.org/virginia"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"REVIVE! offers free training and naloxone through local health departments and CSBs (find yours on the dbhds.virginia.gov REVIVE page). Any pharmacy works too, and nextdistro.org/virginia mails it free.","barriers_and_workarounds":"Rural SW VA has dedicated programs."},
    "sources":["https://dbhds.virginia.gov/behavioral-health/substance-abuse-services/revive/","https://nextdistro.org/virginia","https://law.lis.virginia.gov/vacode/title18.2/chapter7/section18.2-251.03/"]
  },
  { "state":"Washington","abbreviation":"WA","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"RCW 69.50.315: caller and victim protected from simple-possession prosecution; not distribution, and evidence stays usable for other charges."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Standing order.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"WA DOH Naloxone Finder","services":"Map of free naloxone sites: syringe programs, vending boxes, mobile delivery, health departments","website":"https://doh.wa.gov/you-and-your-family/drug-user-health/naloxone-finder"}],
      "mail_based_programs":[{"name":"People's Harm Reduction Alliance","cost":"Free","website":"https://phra.org/naloxone"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Free naloxone by mail from People's Harm Reduction Alliance (phra.org/naloxone), a pharmacy (no Rx), or find a free site on the state's naloxone finder.","barriers_and_workarounds":"Free mail program (PHRA) is robust."},
    "sources":["https://doh.wa.gov/you-and-your-family/drug-user-health/overdose-education-naloxone-distribution","https://doh.wa.gov/you-and-your-family/drug-user-health/naloxone-finder","https://app.leg.wa.gov/rcw/default.aspx?cite=69.50.315"]
  },
  { "state":"West Virginia","abbreviation":"WV","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Caller who stays and IDs themselves is immune from minor possession, underage-drinking, and public-intox charges. The overdose victim gets the same but must complete a court-approved treatment program."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Standing order.","medicaid_coverage_notes":"Covered; copay is $3 or less per month.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"SOAR WV","services":"Naloxone resource page (their own locator map is outdated, per the org -- ask a local pharmacist or use a mail program instead)","website":"https://soarwv.org/resources/naloxone-narcan/"},{"name":"WV Drug Intervention Institute (Nalox(ONE) WV)","services":"Free/low-cost naloxone co-dispensed at partner pharmacies, plus free online naloxone training","website":"https://www.wvdii.org/naloxonewv"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free (injectable or expired Narcan)","website":"https://nextdistro.org/westvirginia"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Harm Reduction Program or Pharmacy.","barriers_and_workarounds":"Pharmacy barriers; use community sites."},
    "sources":["https://soarwv.org/resources/naloxone-narcan/","https://nextdistro.org/westvirginia","https://www.wvdii.org/naloxonewv"]
  },
  { "state":"Wisconsin","abbreviation":"WI","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Statewide standing order","good_samaritan_overdose_immunity":{"exists":true,"scope":"Wis. Stat. 961.443: immunity from possession/paraphernalia prosecution for the caller who seeks help, but not for the person who overdosed, and it doesn't cover probation or parole revocation."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Standing order.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Naloxone Direct Program","services":"Free naloxone for county/tribal health depts, EMS, law enforcement, and community orgs to distribute","website":"https://www.dhs.wisconsin.gov/opioids/narcan-direct.htm"},{"name":"Nalox-ZONE","services":"Free 24/7 public naloxone boxes, 600+ across 60 counties","website":"https://wisconsinvoicesforrecovery.org/naloxzone/"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free","website":"https://nextdistro.org/wisconsin"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"A 24/7 Nalox-ZONE box (600+ across 60 counties) is usually fastest; a participating pharmacy also works.","barriers_and_workarounds":"Check enrolled pharmacy list."},
    "sources":["https://www.dhs.wisconsin.gov/aoda/naloxone.htm","https://www.dhs.wisconsin.gov/opioids/narcan-direct.htm","https://wisconsinvoicesforrecovery.org/naloxzone/","https://nextdistro.org/wisconsin"]
  },
  { "state":"Wyoming","abbreviation":"WY","last_updated":"2026-12-05",
    "legal_framework":{"naloxone_legal_status":"Pharmacist prescriptive authority","good_samaritan_overdose_immunity":{"exists":true,"scope":"SF0074 (2025): last state to adopt immunity. Good-faith callers who stay are protected, up to 2 incidents per 12 months (2nd requires agreeing to treatment)."}},
    "access_channels":{
      "pharmacies":{"mechanism":"Pharmacist authority.","medicaid_coverage_notes":"Covered.","typical_cost":"OTC ~$45"},
      "community_programs":[{"name":"Wyoming Dept. of Health","services":"Free NARCAN for organizations + overdose response training","website":"https://health.wyo.gov/publichealth/prevention/substanceabuseandsuicide/opioid/opioid-overdose-response/"}],
      "mail_based_programs":[{"name":"NEXT Distro","cost":"Free (injectable or expired Narcan)","website":"https://nextdistro.org/wyoming"}]
    },
    "practical_guidance":{"how_to_get_naloxone_quickly":"Any pharmacy sells NARCAN OTC, or order free injectable naloxone (or expired NARCAN) by mail from NEXT Distro. Businesses and organizations can get free state-supplied NARCAN through WDH (health.wyo.gov opioid overdose response page).","barriers_and_workarounds":"Rural, so mail and pharmacies matter; the 2025 Good Samaritan law makes calling 911 safer."},
    "sources":["https://health.wyo.gov/publichealth/prevention/substanceabuseandsuicide/opioid/opioid-overdose-response/","https://nextdistro.org/wyoming"]
  }
];

// Land-bordering states, by abbreviation. Used for "near a border?" navigation
// so people close to a state line can compare access on both sides. Alaska and
// Hawaii have no land neighbors. Kept symmetric.
window.NALOXONE_ADJACENCY = {
  "AL":["FL","GA","MS","TN"],
  "AK":[],
  "AZ":["CA","CO","NM","NV","UT"],
  "AR":["LA","MO","MS","OK","TN","TX"],
  "CA":["AZ","NV","OR"],
  "CO":["AZ","KS","NE","NM","OK","UT","WY"],
  "CT":["MA","NY","RI"],
  "DE":["MD","NJ","PA"],
  "FL":["AL","GA"],
  "GA":["AL","FL","NC","SC","TN"],
  "HI":[],
  "ID":["MT","NV","OR","UT","WA","WY"],
  "IL":["IN","IA","KY","MO","WI"],
  "IN":["IL","KY","MI","OH"],
  "IA":["IL","MN","MO","NE","SD","WI"],
  "KS":["CO","MO","NE","OK"],
  "KY":["IL","IN","MO","OH","TN","VA","WV"],
  "LA":["AR","MS","TX"],
  "ME":["NH"],
  "MD":["DE","PA","VA","WV"],
  "MA":["CT","NH","NY","RI","VT"],
  "MI":["IN","OH","WI"],
  "MN":["IA","ND","SD","WI"],
  "MS":["AL","AR","LA","TN"],
  "MO":["AR","IA","IL","KS","KY","NE","OK","TN"],
  "MT":["ID","ND","SD","WY"],
  "NE":["CO","IA","KS","MO","SD","WY"],
  "NV":["AZ","CA","ID","OR","UT"],
  "NH":["MA","ME","VT"],
  "NJ":["DE","NY","PA"],
  "NM":["AZ","CO","OK","TX","UT"],
  "NY":["CT","MA","NJ","PA","VT"],
  "NC":["GA","SC","TN","VA"],
  "ND":["MN","MT","SD"],
  "OH":["IN","KY","MI","PA","WV"],
  "OK":["AR","CO","KS","MO","NM","TX"],
  "OR":["CA","ID","NV","WA"],
  "PA":["DE","MD","NJ","NY","OH","WV"],
  "RI":["CT","MA"],
  "SC":["GA","NC"],
  "SD":["IA","MN","MT","ND","NE","WY"],
  "TN":["AL","AR","GA","KY","MO","MS","NC","VA"],
  "TX":["AR","LA","NM","OK"],
  "UT":["AZ","CO","ID","NM","NV","WY"],
  "VT":["MA","NH","NY"],
  "VA":["KY","MD","NC","TN","WV"],
  "WA":["ID","OR"],
  "WV":["KY","MD","OH","PA","VA"],
  "WI":["IA","IL","MI","MN"],
  "WY":["CO","ID","MT","NE","SD","UT"]
};
