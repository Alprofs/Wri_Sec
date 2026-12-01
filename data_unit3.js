allLectures.push({
    id: "unit3",
    branch: "structure",
    title: {
        ar: "السكشن 3: أنواع المنشورات العلمية",
        en: "Section 3: Types of Scientific Publications"
    },

    // =========================================================================
    // قسم المراجعة الشاملة (Revision Mindmap)
    // =========================================================================
    revision: [
        {
            title: {
                ar: "مفهوم المنشور العلمي والمانيوسكريبت (Slide 2 & 13)",
                en: "Concept of Scientific Publication & Manuscript"
            },
            branches: [
                {
                    type: "info",
                    nodeTitle: {
                        ar: "ما هو المنشور العلمي؟ (Scientific Publication)",
                        en: "What is a Scientific Publication?"
                    },
                    content: {
                        ar: "• هي وثائق، أو ملصقات (Posters)، أو مخطوطات (Manuscripts)، أو ملخصات (Abstracts)، أو عروض تقديمية شفهية (Oral presentations) ذات طبيعة علمية أو طبية.<br>• تشمل بيانات سريرية أو قبل سريرية (Clinical or Preclinical)، ونتائج التجارب السريرية (Clinical Trials)، أو معلومات عن مركبات/منتجات مرخصة، أو اختبارات المؤشرات الحيوية (Biomarker Tests)، أو التشخيص المرافق (Companion Diagnostic).",
                        en: "• Documents, posters, manuscripts, abstracts, oral presentations, or the like, of a scientific/medical nature.<br>• Includes preclinical/clinical data, clinical trial outcomes, licensed compounds/products, biomarker tests, or companion diagnostics."
                    }
                },
                {
                    type: "info",
                    nodeTitle: {
                        ar: "ما هي المخطوطة البحثية؟ (What is a Manuscript?)",
                        en: "Definition & Lifecycle of a Manuscript"
                    },
                    content: {
                        ar: "• *المخطوطة (Manuscript):* هي العمل البحثي الذي يكتبه الباحث ويقدمه (Submits) للنشر في المجلات العلمية.<br>• تخضع المخطوطات للتحكيم من قِبل *محكّمين أقران (Peer reviewers)* يعينهم *محررو المجلة (Journal editors)* لضمان جودة النشر.<br>• بمجرد نشرها، تساعد الباحثين الآخرين على فهم المنهجيات والتجارب والنتائج.",
                        en: "• *Manuscript:* A research work written and submitted by a researcher to journal publications.<br>• Evaluated by peer reviewers assigned by journal editors to preserve academic rigor.<br>• Once published, it enables other scientists to reproduce and understand methodologies and findings."
                    }
                }
            ]
        },
        {
            title: {
                ar: "⭐ [امتحان هام جداً] مقارنة الورقة البحثية الأصلية ومقالة المراجعة (Slide 4, 6, 7)",
                en: "⭐ [CRITICAL EXAM] Research Papers vs. Review Papers"
            },
            branches: [
                {
                    type: "compare",
                    val1Title: { ar: "الأوراق البحثية الأصلية (Research Papers)", en: "Original Research Papers" },
                    val1: {
                        ar: "• *الهدف:* تقديم معرفة مبنية على البحث، والإبلاغ عن نتائج استقصائية للإجابة عن سؤال محدد.<br>• *طبيعة العمل:* تقدم إضافة وتوسعاً جديداً للأبحاث السابقة (Extended edge).<br>• *البيانات:* توفر بيانات أولية جديدة تماماً وذات صلة (New and relevant data).<br>• *الهيكل:* هيكل كلاسيكي صارم (مقدمة، طرق عمل، نتائج، مناقشة).<br>• *عدد الكلمات (Slide 7):* من *10,000 إلى 100,000* كلمة.",
                        en: "• *Purpose:* Present research-based knowledge; report investigative findings to answer a specific question.<br>• *Nature:* Offers an extended edge to former research works.<br>• *Data:* Provides new, relevant, primary data.<br>• *Structure:* Classic IMRaD format (Intro, Methods, Results, Discussion).<br>• *Word Count:* Between *10,000 to 100,000* words."
                    },
                    val2Title: { ar: "مقالات المراجعة (Review Papers)", en: "Review Papers" },
                    val2: {
                        ar: "• *الهدف:* تقديم تقييم نقدي ومنهجي للأبحاث السابقة لاستكشاف مجالات جديدة من الخاتمة.<br>• *طبيعة العمل:* تحلل وتلخص جميع أنواع *الأبحاث الثانوية* (Secondary research).<br>• *المراجع:* ملخص شامل لخط بحثي قد يضم مراجع لأكثر من *100 دراسة سابقة*.<br>• *الهيكل:* عنوان، مقدمة، تلخيص الدراسات، كتابة النقد والتقييم، خاتمة، والمراجع.<br>• *عدد الكلمات (Slide 7):* من *3,000 إلى 6,000* كلمة فقط.",
                        en: "• *Purpose:* Provide systematic critical evaluations of former work to open new domains.<br>• *Nature:* Systematically analyses all forms of secondary research.<br>• *References:* Comprehensive summary citing more than *100 previous studies*.<br>• *Structure:* Title, Introduction, Summary, Critique, Conclusion, Bibliography.<br>• *Word Count:* Between *3,000 to 6,000* words."
                    }
                },
                {
                    type: "steps",
                    nodeTitle: {
                        ar: "مراحل كتابة مقالة المراجعة (Review Article Steps - Slide 6)",
                        en: "Key Structural Steps of a Review Article"
                    },
                    steps: [
                        { ar: "1. العنوان (Title): يعبر بدقة عن موضوع المراجعة.", en: "1. Title: Defines the core scope." },
                        { ar: "2. المقدمة (Introduction): تحديد خط البحث والأهمية.", en: "2. Introduction: Sets theoretical background." },
                        { ar: "3. تلخيص المقالات السابقة (Summarize the article): عرض الدراسات المرجعية.", en: "3. Summarize the literature: Synthesizes former studies." },
                        { ar: "4. كتابة النقد والتقييم (Write your critique): إبراز نقاط القوة والفجوات.", en: "4. Write your critique: Evaluates methodological strengths & gaps." },
                        { ar: "5. الخاتمة (Conclusion): استنتاج الرؤى وفتح مجالات بحث جديدة.", en: "5. Conclusion: Outlines future directions." },
                        { ar: "6. قائمة المراجع (Bibliography/Citations): توثيق أكثر من 100 دراسة سابقة.", en: "6. Bibliography: Rigorous documentation of sources." }
                    ]
                }
            ]
        },
        {
            title: {
                ar: "رأي الخبراء والرسائل القصيرة (Slide 8 & 9)",
                en: "Expert Opinion & Letters / Brief Communications"
            },
            branches: [
                {
                    type: "compare",
                    val1Title: { ar: "رأي الخبير (Expert Opinion)", en: "Expert Opinion" },
                    val1: {
                        ar: "• مقال يعبر فيه خبير أو أكثر عن رأيهم الشخصي والعلمي في موضوع وثيق الصلة بمجال معرفتهم.<br>• *الركيزة الأساسية:* يعتمد هذا الرأي كلياً على *خبرة الباحثين المتراكمة* (Experience of the researchers) وليس بالضرورة على تجربة معملية جديدة أجريت بالورقة.",
                        en: "• An article expressing the viewpoints of one or more authorities on a subject within their domain.<br>• *Foundation:* Rooted directly in the professional *experience of the researchers* rather than newly executed lab trials."
                    },
                    val2Title: { ar: "الرسائل والمراسلات (Letters / Brief Communications)", en: "Letters & Correspondence" },
                    val2: {
                        ar: "• تشبه رسائل القراء للمحرر في الصحف التقليدية (Letters to the editor).<br>• تتضمن تعليقات موجزة ذات أهمية أكاديمية، أو مصلحة عامة، أو حتى موضوعات سياسية متعلقة بالعلم.<br>• *تنبيه امتحاني حاسم:* *ليست خاضعة دائماً للتحكيم (Not always peer-reviewed)*، وإن حُكّمت، فلا يكون التحكيم شاملاً أو دقيقاً مثل الأوراق البحثية.",
                        en: "• Resemble letters to the editor in mainstream press.<br>• Contain concise remarks on academic, public interest, or political topics.<br>• *CRITICAL EXAM POINT:* *Not always peer-reviewed*, and if reviewed, it is *not as thorough* as research articles."
                    }
                }
            ]
        },
        {
            title: {
                ar: "دراسة الحالة والرسائل الجامعية (Slide 10 & 11)",
                en: "Case Studies & Academic Theses"
            },
            branches: [
                {
                    type: "flip",
                    nodeTitle: {
                        ar: "دراسة الحالة (Case Study - Slide 10)",
                        en: "Case Study (Slide 10)"
                    },
                    content: {
                        ar: "• دراسة تركز بشكل معمق على *حالة فردية محددة لشخص أو لمجموعة واحدة* (Single specific case).<br>• تُستخدم على نطاق واسع في *العلوم الاجتماعية والطب* (Social sciences and Medicine).<br>• *مثال:* التركيز على مريض يعاني من صورة سريرية فريدة لمرض معين (Unique picture of a disease) تستحق توثيقها ومشاركتها مع المجتمع الأكاديمي.",
                        en: "• In-depth study focusing on a *single specific case of an individual or group*.<br>• Extensively utilized across *Medicine and Social Sciences*.<br>• *Example:* Documenting a patient presenting with an unusual/unique clinical pathology worthy of clinical sharing."
                    }
                },
                {
                    type: "flip",
                    nodeTitle: {
                        ar: "الرسالة العلمية (Thesis - Slide 11)",
                        en: "Academic Thesis (Slide 11)"
                    },
                    content: {
                        ar: "• عمل بحثي أصيل (Original research work) يجريه *طالب الدراسات العليا* بهدف الحصول على *درجة الدكتوراه* (Doctoral degree) أو الماجستير.<br>• تمثل في كثير من الأحيان *النواة أو البذرة (The seed)* التي ينبثق منها نشر مقال أو عدة مقالات في مجلات محكمة.",
                        en: "• Original investigation performed by a postgraduate scholar aimed at attaining a doctoral degree.<br>• Frequently acts as *the primary seed* yielding one or more peer-reviewed journal publications."
                    }
                },
                {
                    type: "info",
                    nodeTitle: {
                        ar: "نصيحة اختيار المجلة (Tip 10 - Slide 12)",
                        en: "Journal Selection (Slide 12)"
                    },
                    content: {
                        ar: "• يجب على الباحث تحديد قائمة بالمجلات المستهدفة (Define a list of target journals) قبل وأثناء التقديم، والاستعداد لرفض المخطوطات والتعامل مع ملاحظات المحكمين بمرونة ومثابرة دون إحباط.",
                        en: "• Authors must establish a prioritized list of target journals, anticipate revision/rejection cycles, and address reviewer feedback resiliently."
                    }
                }
            ]
        }
    ],

    // =========================================================================
    // بنك الأسئلة الشامل (Quiz Bank - 24 سؤال متطابق التوازن والصعوبة)
    // =========================================================================
    quiz: [
        // --- أسئلة تعريف المنشورات والمخطوطات (سلايد 2، 13) ---
        {
            q: {
                ar: "وفقاً لما ورد في السكشن، أي من العناصر التالية يعتبر جزءاً معتمداً من المنشورات العلمية (Scientific Publications)؟",
                en: "According to the section, which of the following is formally recognized as a scientific publication?"
            },
            opts: {
                ar: ["المخطوطات والملصقات والعروض التقديمية الطبية", "المقالات الترويجية لمنتجات الشركات غير الموثقة", "المدونات الإلكترونية الشخصية للمهتمين بالصحة", "النشرات الصحفية اليومية الخاصة بأخبار الحوادث"],
                en: ["Manuscripts, posters, and medical oral presentations", "Unverified commercial advertisements for wellness products", "Personal online lifestyle blogs discussing general health", "General daily news bulletins covering local accidents"]
            },
            correct: 0,
            hint: {
                ar: "المنشور العلمي يشمل الوثائق، والملصقات (Posters)، والمخطوطات، والملخصات، والعروض الشفهية ذات الطبيعة الطبية أو العلمية.",
                en: "Scientific publications formally encompass documents, posters, manuscripts, abstracts, and oral presentations of a scientific nature."
            }
        },
        {
            q: {
                ar: "ما هو التعريف الأكاديمي الدقيق لـ 'المخطوطة البحثية' (Manuscript)؟",
                en: "What is the exact academic definition of a 'Manuscript'?"
            },
            opts: {
                ar: ["عمل بحثي يكتبه الباحث ويقدمه للنشر في المجلات العلمية", "كتاب تعليمي مرجعي معتمد ومقرر على طلاب كليات الطب", "تقرير سنوي صادر عن الشركات لتوضيح الأرباح المالية", "ملخص ترويجي مختصر موجه لتسويق الأجهزة في المعارض"],
                en: ["A research work written and submitted for publication in scientific journals", "An established reference textbook assigned to undergraduate medical students", "An annual corporate report tracking financial gains and market revenues", "A promotional brochure intended to market devices across medical expos"]
            },
            correct: 0,
            hint: {
                ar: "المخطوطة (Manuscript) هي النص والعمل البحثي الذي يعده الباحث ويرسله للمجلة العلمية للمراجعة والتحكيم.",
                en: "A manuscript is defined as the original research text written by authors and formally submitted to journals for publishing."
            }
        },
        {
            q: {
                ar: "من هي الجهة المسؤولة عن تعيين المحكّمين الأقران (Peer Reviewers) لتقييم المخطوطة البحثية؟",
                en: "Who holds the direct authority to assign peer reviewers to evaluate a submitted manuscript?"
            },
            opts: {
                ar: ["محررو المجلة العلمية المعنية", "المؤسسة الممولة للبحث بشكل حصري", "الجهات الحكومية المسؤولة عن الرقابة", "الباحث الرئيسي وأعضاء فريقه المعملي"],
                en: ["The editors of the respective journal", "The funding agency supporting the trial", "Governmental regulatory oversight agencies", "The lead investigator and the laboratory team"]
            },
            correct: 0,
            hint: {
                ar: "محررو المجلة (Journal editors) هم من يقومون باختيار وتعيين المحكمين الأقران لضمان جودة المخطوطة المقدمة.",
                en: "Journal editors are responsible for selecting and assigning peer reviewers to maintain scientific quality."
            }
        },

        // --- أسئلة الورقة البحثية الأصلية (سلايد 4، 5) ---
        {
            q: {
                ar: "تتميز الأوراق البحثية الأصلية (Original Research) بأنها:",
                en: "Original Research articles are primarily characterized by:"
            },
            opts: {
                ar: ["امتلاك هيكل كلاسيكي وتقديم بيانات جديدة ذات صلة خضعت للتحكيم", "الاعتماد الحصري على الآراء الشخصية للباحثين دون تجارب عملية", "خلوها التام من متطلبات التحكيم العلمي من قِبل الأقران المتخصصين", "التركيز فقط على التلخيص الأدبي للدراسات المنشورة دون نتائج جديدة"],
                en: ["Possessing a classic structure and providing novel peer-reviewed data", "Relying exclusively on personal opinions without practical trials", "Being totally exempt from external peer-review verification", "Focusing solely on narrative synthesis of past studies without data"]
            },
            correct: 0,
            hint: {
                ar: "الورقة البحثية الأصلية تتميز بهيكل كلاسيكي مقسم (IMRaD)، وتقدم بيانات جديدة وذات صلة بالمجال، وتخضع لمراجعة الأقران.",
                en: "Original articles have a classic structure, provide new relevant findings, and must undergo peer review."
            }
        },
        {
            q: {
                ar: "أي من الأقسام التالية في الورقة البحثية يركز على شرح عينة الدراسة وجمع البيانات والتحليل الإحصائي؟",
                en: "Which section in an original research article details sample population, data collection, and statistical analysis?"
            },
            opts: {
                ar: ["طرق العمل ومنهجية البحث (Methods)", "المقدمة والخلفية النظرية (Introduction)", "المراجع والدراسات السابقة (References)", "الخاتمة والتوصيات العامة (Conclusion)"],
                en: ["Materials and Methods section", "Theoretical Introduction section", "Comprehensive References section", "General Recommendations section"]
            },
            correct: 0,
            hint: {
                ar: "قسم طرق العمل (Methods) يوضح إجراءات البحث، المشاركين (Participants)، جمع البيانات، والتحليل الإحصائي المستخدم.",
                en: "The Methods section explicitly details research procedures, subject selection, data acquisition, and statistical tools."
            }
        },

        // --- أسئلة المقارنة بين Research Paper و Review Paper (سلايد 6، 7) - أسئلة دقيقة وعكسية ---
        {
            q: {
                ar: "ما هو الهدف الجوهري لمقالة المراجعة (Review Paper) مقارنة بالورقة البحثية؟",
                en: "What is the primary objective of a Review Paper as opposed to an original research paper?"
            },
            opts: {
                ar: ["تقديم تقييم نقدي منهجي للأبحاث السابقة لاستكشاف مجالات جديدة", "إجراء تجربة سريرية جديدة على المرضى لاختبار دواء غير مسجل", "نشر آراء سياسية حول التمويل الحكومي للجامعات والمراكز البحثية", "توثيق حالة فردية واحدة فقط لمريض يعاني من طفرة جينية نادرة"],
                en: ["Offering systematic critical evaluations of former research to open new fields", "Executing novel clinical drug interventions directly on patient cohorts", "Publishing socio-political debates regarding academic financial support", "Documenting a single isolated medical presentation of an uncommon disease"]
            },
            correct: 0,
            hint: {
                ar: "هدف مقالة المراجعة هو التقييم النقدي والمنهجي للأبحاث السابقة (Systematic critical evaluations) لاستشراف آفاق جديدة.",
                en: "A review paper aims to systematically criticize former works and explore new domains from synthesized conclusions."
            }
        },
        {
            q: {
                ar: "بينما تركز مقالات المراجعة على تحليل الأبحاث الثانوية، فإن الورقة البحثية (Research Paper) تركز على:",
                en: "While review papers analyze secondary research, an original research paper strictly focuses on:"
            },
            opts: {
                ar: ["تقديم معرفة استقصائية والإبلاغ عن نتائج للإجابة عن سؤال محدد", "إعادة صياغة استنتاجات الآخرين دون إضافة أي أبعاد تجريبية جديدة", "جمع استطلاعات الرأي العام غير المتخصص حول القضايا العلمية", "إعداد ملخصات سريعة خالية من الأرقام والبيانات الإحصائية الدقيقة"],
                en: ["Presenting investigative findings to provide an answer to a specific question", "Paraphrasing existing conclusions without adding experimental novelty", "Compiling informal public surveys concerning ongoing scientific debates", "Drafting brief descriptive reports devoid of exact statistical evidence"]
            },
            correct: 0,
            hint: {
                ar: "الورقة البحثية الأصلية تركز على تقديم معرفة استقصائية للإجابة عن تساؤل علمي محدد، وتقديم إضافة جديدة لما سبق.",
                en: "Research papers remain tightly focused on presenting investigative findings answering a specific scientific question."
            }
        },
        {
            q: {
                ar: "وفقاً لجدول المقارنة بالسكشن، يتراوح عدد الكلمات في الورقة البحثية (Research Paper) ما بين:",
                en: "According to the section's comparison table, the word count of a Research Paper ranges from:"
            },
            opts: {
                ar: ["10,000 إلى 100,000 كلمة", "3,000 إلى 6,000 كلمة", "500 إلى 1,500 كلمة", "50,000 إلى 200,000 كلمة"],
                en: ["10,000 to 100,000 words", "3,000 to 6,000 words", "500 to 1,500 words", "50,000 to 200,000 words"]
            },
            correct: 0,
            hint: {
                ar: "نص جدول السكشن (Slide 7) على أن الورقة البحثية يتراوح حجمها من 10,000 إلى 100,000 كلمة.",
                en: "The lecture comparison slide specifically states that a research paper can be from 10,000 to 100,000 words."
            }
        },
        {
            q: {
                ar: "يتراوح عدد الكلمات المعتاد في مقالة المراجعة (Review Paper) وفقاً لمحتوى السكشن بين:",
                en: "The standard word count of a Review Paper according to the section material is between:"
            },
            opts: {
                ar: ["3,000 إلى 6,000 كلمة", "10,000 إلى 100,000 كلمة", "1,000 إلى 2,000 كلمة", "12,000 إلى 25,000 كلمة"],
                en: ["3,000 to 6,000 words", "10,000 to 100,000 words", "1,000 to 2,000 words", "12,000 to 25,000 words"]
            },
            correct: 0,
            hint: {
                ar: "مقالة المراجعة (Review Paper) تتراوح ما بين 3000 إلى 6000 كلمة كما جاء بالجدول.",
                en: "Slide 7 identifies that a review paper is typically constrained between 3,000 to 6,000 words."
            }
        },
        {
            q: {
                ar: "أي نوع من المنشورات العلمية يعتمد في إعداده على تلخيص شامل لخط بحثي قد يستشهد بأكثر من 100 دراسة سابقة؟",
                en: "Which type of scientific publication relies on a comprehensive summary citing over 100 previous studies?"
            },
            opts: {
                ar: ["مقالات المراجعة (Review articles)", "دراسات الحالة السريرية (Case studies)", "رسائل المحرر الموجزة (Letters to editor)", "العروض التقديمية المعملية (Oral posters)"],
                en: ["Review articles", "Clinical case studies", "Brief letters to the editor", "Internal lab presentations"]
            },
            correct: 0,
            hint: {
                ar: "مقالة المراجعة (Review article) هي ملخص شامل لخط بحثي كامل قد يتضمن الاستشهاد بأكثر من 100 دراسة سابقة.",
                en: "Review articles synthesize an entire research line, often citing well over a hundred foundational studies."
            }
        },
        {
            q: {
                ar: "تتميز مقالات المراجعة (Review Papers) بأنها تعتمد كلياً على جمع وإجراء أبحاث أولية جديدة دون الرجوع للدراسات المنشورة.",
                en: "Review papers are distinguished by conducting brand-new primary bench experiments without reviewing published studies."
            },
            opts: {
                ar: ["صح", "خطأ"],
                en: ["True", "False"]
            },
            correct: 1,
            hint: {
                ar: "خطأ. مقالة المراجعة تعتمد على تحليل الأبحاث الثانوية السابقة (Secondary research) ولا تجري تجارب أولية جديدة.",
                en: "False. Review papers critically analyze secondary research (past published works) rather than executing primary wet-lab trials."
            }
        },

        // --- أسئلة رأي الخبراء (سلايد 8) ---
        {
            q: {
                ar: "يستند مقال 'رأي الخبير' (Expert Opinion) بصورة رئيسية إلى:",
                en: "An 'Expert Opinion' publication derives its core validity primarily from:"
            },
            opts: {
                ar: ["الخبرة العملية والمعرفية المتراكمة للباحثين", "بروتوكولات التجارب المعملية الجديدة التي أجريت بالورقة", "التحليل الإحصائي لبيانات مئات الدراسات السابقة المجمعة", "التصويت المباشر لأفراد المجتمع غير المتخصصين"],
                en: ["The extensive professional experience of the researchers", "Novel laboratory empirical experiments designed in the paper", "Meta-statistical analysis pooled across hundreds of former trials", "Direct popular voting conducted among non-specialized audiences"]
            },
            correct: 0,
            hint: {
                ar: "رأي الخبير (Expert Opinion) يعبر عن وجهة نظر خبير أو أكثر في مجال تخصصهم، ويعتمد أساساً على *خبرة الباحثين*.",
                en: "Expert Opinion articles reflect authorities commenting on their fields, fundamentally based on personal professional experience."
            }
        },
        {
            q: {
                ar: "يُشترط في مقال 'رأي الخبير' أن يكون الموضوع المطروح بعيداً تماماً عن تخصص أو مجال معرفة الباحثين.",
                en: "An Expert Opinion article strictly requires the subject matter to fall completely outside the authors' field of knowledge."
            },
            opts: {
                ar: ["صح", "خطأ"],
                en: ["True", "False"]
            },
            correct: 1,
            hint: {
                ar: "خطأ. يُكتب رأي الخبير حول موضوع وثيق الصلة بمجال معرفة وخبرة الباحث (Close to their field of knowledge).",
                en: "False. Expert opinions are published exclusively on subjects closely aligned with the authors' specialized field."
            }
        },

        // --- أسئلة الرسائل والمراسلات القصيرة (سلايد 9) - دقيقة وعكسية ---
        {
            q: {
                ar: "أي من العبارات الآتية تصف بدقة طبيعة التحكيم في 'الرسائل والمراسلات' (Letters / Correspondence)؟",
                en: "Which statement accurately describes peer review in 'Letters / Brief Communications'?"
            },
            opts: {
                ar: ["لا تخضع دائماً للتحكيم، وتحكيمها ليس شاملاً كالأوراق البحثية", "تخضع دائماً لأدق وأطول مراحل التحكيم العلمي في المجلة", "يتم تحكيمها من قِبل لجان دولية مشتركة حصراً قبل النشر", "يُمنع تحكيمها نهائياً بموجب اللوائح العالمية للنشر الطبي"],
                en: ["They are not always peer-reviewed, and review is less thorough than for articles", "They are invariably subjected to the most rigorous and exhaustive peer review", "They must strictly be peer-reviewed by joint international panels before release", "They are strictly prohibited from undergoing peer scrutiny by publishing laws"]
            },
            correct: 0,
            hint: {
                ar: "الرسائل (Letters) ليست محكّمة دائماً (Not always peer-reviewed)، والتحكيم فيها ليس دقيقاً أو شاملاً كالمقالات البحثية الأصلية.",
                en: "Letters are not consistently peer-reviewed, and when reviewed, the scrutiny is not as thorough as research articles."
            }
        },
        {
            q: {
                ar: "يمكن أن تتضمن رسائل المحرر (Letters to the editor) تعليقات موجزة تخص:",
                en: "Letters to the editor may incorporate concise commentaries regarding:"
            },
            opts: {
                ar: ["موضوعات أكاديمية، أو قضايا ذات اهتمام عام، أو موضوعات سياسية", "بروتوكولات تفصيلية لصناعة أدوية جديدة بجميع مراحلها الكيميائية", "رسائل ماجستير كاملة غير مجتزأة لطلاب الدراسات العليا", "نتائج مجمعة لأكثر من 15 تجربة سريرية عالمية كبرى"],
                en: ["Academic discussions, matters of public interest, or political topics", "Step-by-step chemical manufacturing manuals for brand new molecules", "Entire unabridged doctoral dissertations submitted by postgraduates", "Pooled primary clinical findings from over 15 multi-center trials"]
            },
            correct: 0,
            hint: {
                ar: "تشمل الرسائل تعليقات موجزة تهم الشأن الأكاديمي، أو المصلحة العامة، أو حتى الشؤون والقرارات السياسية المرتبطة بالمجال.",
                en: "Letters contain brief commentary on academic, public interest, or political topics relevant to the scientific community."
            }
        },
        {
            q: {
                ar: "تخضع الرسائل والمراسلات القصيرة (Letters) لنفس دقة وشمولية مراجعة الأقران التي تخضع لها المقالات البحثية الأصلية.",
                en: "Letters and brief communications undergo the exact same thoroughness of peer review as full original research articles."
            },
            opts: {
                ar: ["صح", "خطأ"],
                en: ["True", "False"]
            },
            correct: 1,
            hint: {
                ar: "خطأ. نص السكشن على أن مراجعة الرسائل ليست شاملة أو دقيقة مثل مراجعة المقالات البحثية (Not as thorough as with research articles).",
                en: "False. The curriculum explicitly highlights that review for letters is not as thorough as it is for research articles."
            }
        },

        // --- أسئلة دراسة الحالة (سلايد 10) ---
        {
            q: {
                ar: "تُعرَّف 'دراسة الحالة' (Case Study) بأنها دراسة تركز بشكل رئيسي على:",
                en: "A 'Case Study' is formally defined as an investigation that focuses predominantly on:"
            },
            opts: {
                ar: ["حالة فردية محددة لشخص أو لمجموعة معينة", "تطبيق تحليلات إحصائية معقدة على آلاف المتطوعين", "مراجعة شاملة لجميع الدراسات التاريخية في تخصص معين", "تقييم السياسات الإدارية للمستشفيات العامة بصورة مجردة"],
                en: ["A single specific case involving an individual person or group", "Executing high-powered multivariate statistics on large cohorts", "Synthesizing comprehensive historical archives of a clinical field", "Evaluating administrative workflows in general healthcare centers"]
            },
            correct: 0,
            hint: {
                ar: "دراسة الحالة تركز على *حالة فردية محددة* لشخص واحد أو مجموعة واحدة (Single specific case).",
                en: "A case study investigates a single specific case of a person or group in real-world clinical/social contexts."
            }
        },
        {
            q: {
                ar: "في أي المجالات التالية يُعد استخدام دراسات الحالة (Case Studies) واسع الانتشار بصورة ملحوظة؟",
                en: "In which of the following fields are Case Studies particularly widely utilized?"
            },
            opts: {
                ar: ["العلوم الطبية والعلوم الاجتماعية", "الكيمياء النظرية والفيزياء الفلكية", "هندسة التعدين والجيولوجيا التكتونية", "البرمجة اللغوية وعلوم الاتصالات السلكية"],
                en: ["Medical sciences and social sciences", "Theoretical chemistry and astrophysics", "Mining engineering and structural geology", "Hardware networking and telecommunications"]
            },
            correct: 0,
            hint: {
                ar: "تُستخدم دراسة الحالة على نطاق واسع في *العلوم الاجتماعية والطب* (Widely used in social sciences and medicine).",
                en: "Case studies find their widest application across Medicine and the Social Sciences."
            }
        },
        {
            q: {
                ar: "نشر تقرير عن مريض ظهرت عليه صورة سريرية غير مألوفة لمرض معين يعتبر مثالاً نموذجياً على:",
                en: "Reporting a patient who exhibited a unique presentation of a disease is a classic example of a:"
            },
            opts: {
                ar: ["دراسة الحالة (Case study)", "مقالة المراجعة المنهجية (Review article)", "رأي الخبير المجرد (Expert opinion)", "رسالة أطروحة الدكتوراه (Doctoral thesis)"],
                en: ["Clinical Case Study", "Systematic Review Article", "Pure Expert Opinion", "Doctoral Dissertation"]
            },
            correct: 0,
            hint: {
                ar: "عرض مريض ذي صورة مرضية فريدة تستحق المشاركة مع المجتمع الطبي هو تطبيق مباشر لـ *دراسة الحالة (Case study)*.",
                en: "Focusing on a patient with a unique picture of a disease is the standard definition of a medical Case Study."
            }
        },

        // --- أسئلة الرسائل الجامعية (سلايد 11) ---
        {
            q: {
                ar: "ما هو الوصف الأكاديمي الدقيق لـ 'الرسالة العلمية' (Thesis)؟",
                en: "What is the exact academic description of a 'Thesis'?"
            },
            opts: {
                ar: ["عمل بحثي أصيل يجريه طالب دراسات عليا لنيل درجة الدكتوراه", "مقال صحفي قصير يهدف لتوعية المجتمع بالأمراض الموسمية", "تقرير صادر عن لجان التحكيم لتوضيح أسباب رفض المخطوطة", "ملخص غير محكم يُعرض في ورش العمل التدريبية لطلاب الكلية"],
                en: ["Original research conducted by a postgraduate student for a doctoral degree", "A concise newspaper column raising awareness on seasonal infections", "An editorial review report explaining manuscript rejection grounds", "An unindexed abstract presented at undergraduate training workshops"]
            },
            correct: 0,
            hint: {
                ar: "الرسالة (Thesis) هي عمل بحثي أصيل يجريه طالب الدراسات العليا بهدف الحصول على درجة علمية كالدكتوراه.",
                en: "A thesis represents original research carried out by a postgraduate researcher targeting an advanced degree (e.g., doctorate)."
            }
        },
        {
            q: {
                ar: "يمكن أن تمثل الرسالة الجامعية (Thesis) النواة أو البذرة (Seed) التي ينبثق عنها:",
                en: "An academic thesis can frequently serve as the foundational seed that leads to:"
            },
            opts: {
                ar: ["نشر مقال أو عدة مقالات في مجلات علمية محكمة", "إلغاء إجراءات التحكيم في المجلات البحثية المتخصصة", "منع الباحثين الآخرين من إجراء أبحاث في نفس التخصص", "تحويل البحث العلمي الموثق إلى رواية خيال علمي أدبية"],
                en: ["Publishing one or more articles in peer-reviewed journals", "Waiving peer-review criteria across specialized journals", "Preventing other scientists from investigating the same domain", "Transforming empirical records into speculative science fiction"]
            },
            correct: 0,
            hint: {
                ar: "تعد الرسالة العلمية بذرة رئيسية يستخرج منها الباحث ورقة أو عدة مقالات بحثية تُنشر في مجلات محكمة.",
                en: "A thesis frequently serves as the seed from which one or more peer-reviewed papers are written and published."
            }
        },

        // --- أسئلة شاملة ومقارنات متقدمة (سلايد 3، 6، 12) ---
        {
            q: {
                ar: "وفقاً للخطوات المعروضة بالسكشن، أي خطوة تأتي مباشرة بعد مرحلة 'تلخيص المقالات' عند إعداد مقالة المراجعة؟",
                en: "In the review article diagram, which step immediately succeeds summarizing the articles?"
            },
            opts: {
                ar: ["كتابة النقد والتقييم (Write your critique)", "كتابة المراجع النهائية (Bibliography)", "اختيار مجلة النشر (Target journals)", "وضع تصميم المنهجية المعملية (Methods)"],
                en: ["Writing your critique", "Listing citations and bibliography", "Selecting prospective target journals", "Executing laboratory bench protocols"]
            },
            correct: 0,
            hint: {
                ar: "المخطط في Slide 6: (Title -> Introduction -> Summarize the article -> Write your critique -> Conclusion -> Bibliography).",
                en: "The diagram explicitly routes: Summarize the article -> Write your critique -> Conclusion -> Bibliography."
            }
        },
        {
            q: {
                ar: "تتضمن النصيحة رقم 10 المذكورة في السكشن بشأن تقديم ونشر المقالات العلمية ضرورة:",
                en: "Tip 10 presented in the section regarding scientific publishing specifically advises researchers to:"
            },
            opts: {
                ar: ["تحديد قائمة بالمجلات المستهدفة للنشر مسبقاً", "التوقف عن النشر عند تلقي أول قرار بالرفض", "إرسال نفس المخطوطة لعدة مجلات في نفس الوقت", "تجنب الاستعانة بآراء المحكمين في تعديل البحث"],
                en: ["Define a curated list of target journals beforehand", "Cease manuscript submission upon receiving a rejection", "Submit the identical manuscript simultaneously to several journals", "Ignore reviewer feedback when revising the study"]
            },
            correct: 0,
            hint: {
                ar: "النصيحة رقم 10 (Tip 10 - Slide 12) تؤكد على: (Choice of journal: define a list of target journals).",
                en: "Tip 10 states: 'Choice of journal: define a list of target journals!' and to persevere despite rejections."
            }
        },
        {
            q: {
                ar: "المنشورات التي تتناول نتائج اختبارات المؤشرات الحيوية (Biomarkers) أو التشخيص المرافق (Companion Diagnostics) لا تندرج تحت المنشورات العلمية.",
                en: "Publications reporting results of Biomarker Tests or Companion Diagnostics do not fall under scientific publications."
            },
            opts: {
                ar: ["صح", "خطأ"],
                en: ["True", "False"]
            },
            correct: 1,
            hint: {
                ar: "خطأ. نص تعريف المنشور العلمي (Slide 2) صراحة على أنه يشمل اختبارات المؤشرات الحيوية والتشخيص المرافق للمركبات المرخصة.",
                en: "False. Slide 2 explicitly includes data regarding applicable Biomarker Tests or Companion Diagnostics under scientific publications."
            }
        }
    ]
});