allLectures.push({
    id: "unit1",
    branch: "structure",
    title: {
        ar: "السكشن 1: مقدمة في الكتابة العلمية وقواعد البيانات",
        en: "Section 1: Intro to Scientific Writing & Databases"
    },

    // =========================================================================
    // قسم المراجعة المركزة والشاملة (Revision Section)
    // =========================================================================
    revision: [
        {
            title: {
                ar: "تعريف الكتابة العلمية وما يميزها (Slides 4, 13)",
                en: "Definition & Distinction of Scientific Writing (Slides 4, 13)"
            },
            branches: [
                {
                    type: "info",
                    nodeTitle: {
                        ar: "التعريف المعتمد للكتابة العلمية (Definition)",
                        en: "Accredited Definition of Scientific Writing"
                    },
                    content: {
                        ar: "• *الكتابة العلمية (Scientific Writing):* هي شكل تقني ومتخصص من أشكال الكتابة، يهدف إلى **نقل وتوصيل المعلومات العلمية من العلماء إلى علماء ومتخصصين آخرين**، سواء في شكل وثيقة، أو كتاب، أو عرض تقديمي مكتوب.<br>• *الجمهور المستهدف:* العلماء والباحثون والأقران المتخصصون (Other scientists).",
                        en: "• *Scientific Writing:* A technical form of writing that communicates scientific information **to other scientists** in a document, book, or presentation in written form.<br>• *Target Audience:* Strictly other scientists, researchers, and professional peers."
                    }
                },
                {
                    type: "compare",
                    val1Title: { ar: "الكتابة العلمية المتخصصة", en: "Scientific Writing" },
                    val1: {
                        ar: "• ليست مجرد كتابة 'عن العلوم'؛ بل هي الكتابة الفنية التي يمارسها العلماء لنشر نتائجهم.<br>• تعكس نفس مستوى **الدقة والصرامة (Precision)** المطلوب في إجراء التجارب والأبحاث المعملية.",
                        en: "• Not merely writing *about* science; it is the technical writing researchers do to communicate research.<br>• Must reflect the exact same **precision** demanded during the empirical research process."
                    },
                    val2Title: { ar: "الكتابة العامة عن العلوم", en: "Writing About Science" },
                    val2: {
                        ar: "• تبسيط المفاهيم ونقل الأخبار العلمية لعامة القراء والجمهور غير المتخصص.<br>• تهدف للتثقيف العام وتفتقر للمنهجية الصارمة والتفاصيل التقنية الدقيقة لإعادة تكرار التجربة.",
                        en: "• Simplifies scientific developments for the lay public and non-specialist readers.<br>• Aimed at general literacy and lacks strict experimental methodology needed for replication."
                    }
                }
            ]
        },
        {
            title: {
                ar: "أهمية الكتابة العلمية وأشكالها المتعددة (Slides 5, 6, 10)",
                en: "Importance & Diverse Forms of Scientific Writing (Slides 5, 6, 10)"
            },
            branches: [
                {
                    type: "info",
                    nodeTitle: {
                        ar: "لماذا تعد الكتابة حيوية في مجال العلوم؟ (Why is it Important?)",
                        en: "Why is Writing Essential in Science?"
                    },
                    content: {
                        ar: "• تمثل **القناة الرئيسية والأساسية (Primary channel)** لنقل المعرفة وتداولها بين المجتمعات الأكاديمية.<br>• تسهم في توثيق ونقل الأفكار، والأنشطة البحثية، والنتائج التجريبية إلى الآخرين.<br>• *قاعدة ذهبية:* قياسات وتجارب العلماء، مهما بلغت دقتها وتعقيدها، **تظل بلا قيمة حقيقية ما لم يتم توثيقها، والتحقق منها (Validated)، ومشاركتها مع المجتمع العلمي**.",
                        en: "• It is the **primary channel** for communicating accumulated scientific knowledge.<br>• Documents and transmits hypotheses, experimental activities, and discoveries to peers.<br>• *Core Principle:* Scientific experiments and measurements remain meaningless unless they are **documented, validated, and shared** to become valuable to others."
                    }
                },
                {
                    type: "tree",
                    nodeTitle: {
                        ar: "أمثلة وأشكال الكتابة العلمية (Examples of Scientific Writing)",
                        en: "Forms and Examples of Scientific Writing"
                    },
                    leafs: [
                        { ar: "1. دفاتر المختبر وتدوين التجارب المعملية (Laboratory Notebooks)", en: "1. Laboratory Notebooks" },
                        { ar: "2. تقارير المشاريع العلمية والأكاديمية (Project Reports)", en: "2. Project Reports" },
                        { ar: "3. المقالات المنشورة في المجلات الأكاديمية (Academic Journal Articles)", en: "3. Academic Journal Articles" },
                        { ar: "4. المجلات العلمية المتخصصة (Scientific Magazines)", en: "4. Scientific Magazines" },
                        { ar: "5. الكتب العلمية والملصقات البحثية والأوراق (Books, Posters, Papers)", en: "5. Books, Posters, and Research Papers" },
                        { ar: "6. البرديات التاريخية الطبية والعلمية (Historical Papyrus)", en: "6. Ancient Papyrus Records" }
                    ]
                }
            ]
        },
        {
            title: {
                ar: "الجذور التاريخية: الحضارة والكتابة والبردي (Slides 7, 8, 9)",
                en: "Historical Foundations: Civilization & Egyptian Writing (Slides 7, 8, 9)"
            },
            branches: [
                {
                    type: "info",
                    nodeTitle: {
                        ar: "مفهوم الحضارة الإنسانية (Definition of Civilization)",
                        en: "Concept and Characteristics of Civilization"
                    },
                    content: {
                        ar: "• **الحضارة:** حالة متقدمة من التطور الفكري والثقافي والمادي في المجتمع البشري.<br>• تتسم تاريخياً بالتقدم في الفنون والعلوم، وظهور المؤسسات السياسية والاجتماعية المعقدة.<br>• ارتبطت الحضارة بشكل جوهري بـ **الاستخدام المكثف لأنظمة التدوين وحفظ السجلات، ولا سيما الكتابة (Record-keeping, including writing)**.",
                        en: "• **Civilization:** An advanced state of intellectual, cultural, and material development marked by progress in arts and sciences.<br>• Characterized by complex institutions and specifically **the extensive use of record-keeping, prominently including writing**."
                    }
                },
                {
                    type: "flip",
                    nodeTitle: {
                        ar: "بدايات الكتابة عالمياً (How Did Writing Begin?)",
                        en: "The Emergence of Writing Tools and Ink"
                    },
                    content: {
                        ar: "• بدأ تدوين المعرفة وحفظها باستخدام **الحبر (Ink) مع فُرَش وأقلام القصب (Reed brushes and pens)** لأول مرة تاريخياً في **مصر القديمة**.<br>• اعتمد المصريون القدماء على **ورق البردي (Egyptian Papyrus)** لتدوين أسرار الطب والعلوم والرياضيات، ليمثل أقدم أشكال التوثيق العلمي المكتوب في التاريخ البشري.",
                        en: "• Writing using **ink with reed brushes and pens was first found in Egypt**.<br>• Ancient Egyptians utilized **papyrus** to preserve medicinal, pharmaceutical, and scientific discoveries, marking the earliest written scientific records."
                    }
                }
            ]
        },
        {
            title: {
                ar: "دوافع الكتابة ومعوقاتها وسبل تجاوزها (Slides 11, 12)",
                en: "Drivers, Barriers & Overcoming Strategies in Writing (Slides 11, 12)"
            },
            branches: [
                {
                    type: "tree",
                    nodeTitle: {
                        ar: "لماذا نكتب؟ الدوافع المهنية والأكاديمية (Why Write?)",
                        en: "Motivations for Scientific Writing"
                    },
                    leafs: [
                        { ar: "• التقدم والترقي المهني والوظيفي (Advance professionally)", en: "• Advance professionally" },
                        { ar: "• التأهل للحصول على المنح البحثية والتمويل (Qualify for grants)", en: "• Qualify for research grants" },
                        { ar: "• دعم المؤسسة التابع لها كالاعتماد الأكاديمي (Contribute to institution)", en: "• Contribute to institutional accreditation" },
                        { ar: "• إثراء التخصص العلمي والإسهام في المعرفة (Contribute to your field)", en: "• Contribute to the scientific field" },
                        { ar: "• تحسين الممارسة المهنية (سد الفجوة بين العلوم الأساسية والسريرية)", en: "• Translate basic science into clinical practice" },
                        { ar: "• الرضا والنمو الشخصي واكتساب خبرات جديدة (Personal satisfaction)", en: "• Personal satisfaction & continuous learning" }
                    ]
                },
                {
                    type: "compare",
                    val1Title: { ar: "المعوقات الشائعة (Common Barriers)", en: "Common Barriers" },
                    val1: {
                        ar: "1. ضيق الوقت والانشغال (Lack of time).<br>2. عدم الإلمام بخطوات عملية النشر (Unfamiliarity with process).<br>3. التجارب السابقة السيئة كالرفض والانتقاد (Rejection & criticism).",
                        en: "1. Lack of time.<br>2. Unfamiliarity with the process (not knowing where to begin).<br>3. Negative experiences (rejection & peer criticism)."
                    },
                    val2Title: { ar: "حلول لتجاوز العقبات (Solutions & Mindset)", en: "Practical Solutions" },
                    val2: {
                        ar: "• تطبيق استراتيجيات التخطيط والتنظيم (Planning strategies).<br>• إدراك أن الأمر منظم وليس بالغ التعقيد (Not that complicated).<br>• تقبل الرفض برحابة صدر: الجميع يواجه الرفض ولكن **الإصرار والمثابرة يؤتي ثماره حتماً (Persistence pays)**.",
                        en: "• Implementing structured planning strategies.<br>• Recognizing the workflow is manageable.<br>• Acknowledging that rejection happens to everyone, but persistence pays off."
                    }
                }
            ]
        },
        {
            title: {
                ar: "خطوات المنهج العلمي السبعة (Slide 14)",
                en: "The Seven Steps of the Scientific Method (Slide 14)"
            },
            branches: [
                {
                    type: "steps",
                    nodeTitle: {
                        ar: "التسلسل المعياري للمنهج العلمي (The Scientific Method)",
                        en: "Sequential Workflow of the Scientific Method"
                    },
                    steps: [
                        { ar: "1. تحديد المشكلة أو طرح التساؤل (Problem / Question)", en: "1. Define Problem / Formulate Question" },
                        { ar: "2. الملاحظة والبحث في الأدبيات السابقة (Observation / Research)", en: "2. Observation / Background Research" },
                        { ar: "3. صياغة الفرضية العلمية التفسيرية (Formulate a Hypothesis)", en: "3. Formulate a Testable Hypothesis" },
                        { ar: "4. إجراء التجارب المعملية والعملية (Experiment)", en: "4. Conduct Controlled Experiment" },
                        { ar: "5. جمع البيانات وتحليلها إحصائياً (Collect and Analyze Results)", en: "5. Collect and Analyze Results" },
                        { ar: "6. استخلاص الاستنتاجات العلمية (Conclusion)", en: "6. Draw Logical Conclusion" },
                        { ar: "7. **مشاركة ونشر النتائج (Communicate the Results)**: وهي المرحلة التي تنبثق منها الكتابة العلمية لنشر العلم.", en: "7. **Communicate the Results**: The final critical step realized directly through scientific writing." }
                    ]
                }
            ]
        },
        {
            title: {
                ar: "مصادر البحث وآلية البحث في ScienceDirect (Slides 15-21)",
                en: "Literature Databases & Searching ScienceDirect (Slides 15-21)"
            },
            branches: [
                {
                    type: "tree",
                    nodeTitle: {
                        ar: "أهم محركات وقواعد البيانات المعروضة (Databases)",
                        en: "Key Biomedical Databases"
                    },
                    leafs: [
                        { ar: "1. **ScienceDirect:** قاعدة بيانات ضخمة تابعة لدار Elsevier تتيح المقالات والكتب وفصول الأبحاث.", en: "1. ScienceDirect: Leading database for full-text scientific articles and book chapters." },
                        { ar: "2. **PubMed:** المحرك الرائد عالمياً للمقالات الطبية والحيوية المعتمد من المكتبة الوطنية للطب (NLM).", en: "2. PubMed: Primary global engine for biomedical literature and citations by NLM." },
                        { ar: "3. **Google Scholar:** محرك بحث مجاني شامل للأدبيات الأكاديمية والرسائل الجامعية.", en: "3. Google Scholar: Broad scholarly search engine across multidisciplinary disciplines." }
                    ]
                },
                {
                    type: "steps",
                    nodeTitle: {
                        ar: "خطوات البحث والخيارات في ScienceDirect (Search Workflow)",
                        en: "ScienceDirect Search Methodology"
                    },
                    steps: [
                        { ar: "*الدخول للموقع:* من خلال الرابط الرسمي (sciencedirect.com).", en: "*Accessing:* Navigate directly via URL (sciencedirect.com)." },
                        { ar: "*البحث السريع (Quick / Basic Search):* استخدام الخانات في أعلى الشاشة وإدخال أحد المتغيرات الآتية: **الكلمات المفتاحية (Keywords)**، أو **اسم الباحث (Author name)**، أو **عنوان المجلة/الكتاب (Title of journal or book)**.", en: "*Basic / Quick Search:* Input at least one field into top boxes: **Keywords**, **Author name**, or **Journal/Book title**." },
                        { ar: "*تصفية النتائج (Filtering):* ميزة البحث السريع تتيح لك تطبيق الفلاتر (Filter afterwards) بناءً على سنة النشر، ونوع الوثيقة، والتخصص.", en: "*Post-Search Filtering:* Allows narrowing results by publication years, document types, or subjects." },
                        { ar: "*خيارات إضافية:* إمكانية تنفيذ بحث متقدم (Advanced search) أو تصفح المجلات والكتب المنشورة مباشرة (Browse journals & books).", en: "*Extended Features:* Conducting complex advanced searches and direct journal/book browsing." },
                        { ar: "*تطبيق صيدلي:* مثل البحث عن: (Role of azithromycin antibiotic in treatment of COVID-19 virus).", en: "*Pharmaceutical Query Case:* e.g., 'Role of azithromycin antibiotic in treatment of COVID-19 virus'." }
                    ]
                }
            ]
        }
    ],

    // =========================================================================
    // بنك الأسئلة الامتحانية الفاخرة (Quiz Bank - 24 سؤال متقن للغاية)
    // =========================================================================
    quiz: [
        // --- 1. مفهوم الكتابة العلمية والجمهور المستهدف ---
        {
            q: {
                ar: "وفقاً للتعريف الأكاديمي، ما هي الطبيعة الجوهرية للكتابة العلمية (Scientific Writing)؟",
                en: "According to the academic definition, what is the fundamental nature of Scientific Writing?"
            },
            opts: {
                ar: [
                    "شكل فني متخصص يتواصل به العلماء مع غيرهم من العلماء",
                    "أسلوب قصصي وصفي يهدف لتبسيط المفاهيم لعامة المجتمع",
                    "نثر أدبي خيالي يعالج التطورات المستقبلية غير المؤكدة",
                    "تدوين عشوائي للمشاعر والانطباعات الشخصية أثناء التجربة"
                ],
                en: [
                    "A technical form communicating info to other scientists",
                    "A narrative approach simplifying facts for the public",
                    "Speculative literary prose exploring futuristic events",
                    "Random subjective impressions during lab experiments"
                ]
            },
            correct: 0,
            hint: {
                ar: "الكتابة العلمية تُعرَّف بنص السلايد على أنها 'شكل تقني من أشكال الكتابة ينقل المعلومات العلمية إلى علماء آخرين' (To other scientists).",
                en: "Scientific writing is explicitly defined as a technical form of writing that communicates scientific information strictly *to other scientists*."
            }
        },
        {
            q: {
                ar: "من هو الجمهور المستهدف المباشر والأساسي في نصوص الكتابة العلمية (Scientific Writing)؟",
                en: "Who is the primary and direct target audience for Scientific Writing?"
            },
            opts: {
                ar: [
                    "العلماء والباحثون المتخصصون والأقران الأكاديميون",
                    "عموم القراء غير المتخصصين في الصحف اليومية",
                    "مؤلفو الروايات الخيالية وكتاب الأدب المعاصر",
                    "طلاب المدارس الابتدائية والمهتمون بالمقالات العامة"
                ],
                en: [
                    "Specialized scientists, researchers, and academic peers",
                    "General non-expert readers of local daily newspapers",
                    "Fiction novelists and contemporary literature writers",
                    "Primary school students and general science readers"
                ]
            },
            correct: 0,
            hint: {
                ar: "توجه الكتابة العلمية الرصينة إلى المجتمع البحثي والمتخصصين (Other scientists)، بينما الجمهور العام يتلقى ما يُعرف بـ Science Writing.",
                en: "Scientific writing is written specifically for professional peers and fellow researchers, not the general lay audience."
            }
        },
        {
            q: {
                ar: "تعد الكتابة العلمية مجرد إعادة صياغة للمفاهيم المعقدة في صورة لغة عامية غير رسمية لتناسب الجميع.",
                en: "Scientific writing is merely restating complex concepts using informal plain language suitable for all."
            },
            opts: {
                ar: ["صح", "خطأ"],
                en: ["True", "False"]
            },
            correct: 1,
            hint: {
                ar: "عبارة خاطئة. الكتابة العلمية تقنية، رسمية، ودقيقة جداً وموجهة لعلماء، وليست مجرد تبسيط عام بلغة غير رسمية.",
                en: "False. Scientific writing demands technical rigor, exact precision, and formal tone directed specifically at scholars."
            }
        },

        // --- 2. تمييز الكتابة العلمية عن غيرها وعنصر الدقة ---
        {
            q: {
                ar: "كيف تختلف الكتابة العلمية (Scientific Writing) بصورة جوهرية عن الكتابة العامة عن العلوم؟",
                en: "How does Scientific Writing fundamentally differ from general writing about science?"
            },
            opts: {
                ar: [
                    "ليست مجرد كتابة عن العلم بل تعكس دقة عملية البحث نفسها",
                    "تعتمد بالكامل على الحبكة الروائية والتشويق لجذب الانتباه",
                    "تستبعد استخدام الجداول الإحصائية وتكتفي بالسرد الوصفي",
                    "تقتصر فقط على تدوين الأخبار العاجلة دون توثيق التجارب"
                ],
                en: [
                    "It is not just about science; it reflects research precision",
                    "It relies entirely on dramatic suspense to attract focus",
                    "It omits statistical tables relying purely on narrative",
                    "It is restricted to breaking news without experiment records"
                ]
            },
            correct: 0,
            hint: {
                ar: "أكد السلايد رقم 13 أن الكتابة العلمية ليست مجرد كتابة 'عن' العلم، بل يجب أن تعكس نفس الدقة (Precision) المطلوبة في خطوات البحث العلمي.",
                en: "Slide 13 states: 'Scientific writing is not just writing about science; it must reflect the same precision demanded in the research process.'"
            }
        },
        {
            q: {
                ar: "ما هي السمة التي يجب أن تنعكس في الكتابة العلمية بنفس القدر الذي تتطلبه العملية البحثية المعملية؟",
                en: "Which attribute must be reflected in scientific writing to the same degree demanded in laboratory research?"
            },
            opts: {
                ar: [
                    "الدقة التامة والضبط المحكم في العرض اللفظي والبياني",
                    "الغموض والترميز الفلسفي لإتاحة التأويلات المتعددة",
                    "البساطة المطلقة الخالية من أي تفاصيل فنية متخصصة",
                    "العاطفة الذاتية وإبراز الانطباعات النفسية للباحثين"
                ],
                en: [
                    "Utmost precision and rigorous technical presentation",
                    "Philosophical ambiguity permitting diverse interpretations",
                    "Absolute simplicity totally devoid of technical details",
                    "Subjective emotionality highlighting personal impressions"
                ]
            },
            correct: 0,
            hint: {
                ar: "الدقة (Precision) هي الركيزة التي تربط البحث بالكتابة؛ فكل تجربة دقيقة تتطلب توثيقاً كتابياً على نفس المستوى من الدقة.",
                en: "Scientific writing demands identical precision to the laboratory experimental steps to ensure accurate reproduction."
            }
        },

        // --- 3. أهمية الكتابة والتوثيق العلمي ---
        {
            q: {
                ar: "مهما بلغت دقة التجارب والقياسات المعملية للعلماء، فإن نتائج هذا العمل تظل بلا فائدة حقيقية ما لم يتم:",
                en: "Regardless of laboratory measurement precision, experimental results lack genuine value unless they are:"
            },
            opts: {
                ar: [
                    "توثيقها، والتحقق من صحتها، ومشاركتها مع المجتمع العلمي",
                    "إخفاؤها وحجب تفاصيلها عن الباحثين لحفظ حقوق الأسبقية",
                    "تحويلها إلى نصوص مسرحية أو مقالات أدبية في المجلات",
                    "نشرها حصرياً على مواقع التواصل العام قبل التحكيم"
                ],
                en: [
                    "Documented, validated, and actively shared with others",
                    "Concealed from fellow researchers to preserve priority",
                    "Converted into entertaining theatrical scripts or poems",
                    "Disseminated on mass social networks prior to peer review"
                ]
            },
            correct: 0,
            hint: {
                ar: "نصت السلايدات على: 'the results of that work must be documented, validated, and shared for it to be valuable to others'.",
                en: "Scientific work gains true value only when it is systematically documented, critically validated, and widely shared."
            }
        },
        {
            q: {
                ar: "تعد الكتابة العلمية هي القناة الأساسية والرئيسية (Primary channel) لنقل وتداول المعرفة العلمية.",
                en: "Scientific writing represents the primary channel for communicating accumulated scientific knowledge."
            },
            opts: {
                ar: ["صح", "خطأ"],
                en: ["True", "False"]
            },
            correct: 0,
            hint: {
                ar: "صح، فالكتابة العلمية هي الوسيلة الرسمية والمعتمدة لنقل النظريات والبيانات وتوثيق نتائج العلوم عبر العصور.",
                en: "True. It is recognized as the definitive primary channel through which validated discoveries are archived and communicated."
            }
        },

        // --- 4. نماذج وأشكال الكتابة العلمية (Examples) ---
        {
            q: {
                ar: "أي من الآتي يمثل نموذجاً معتمداً من أشكال ووثائق الكتابة العلمية (Examples of scientific writing)؟",
                en: "Which of the following represents a recognized form of scientific writing documents?"
            },
            opts: {
                ar: [
                    "دفاتر تدوين التجارب المعملية والمقالات في المجلات الأكاديمية",
                    "الروايات الأدبية المستوحاة من الأساطير الشعبية والتاريخية",
                    "المقالات الافتتاحية الحوارية المعبرة عن الآراء الشخصية",
                    "مدونات اليوميات والخواطر الفردية غير الموثقة منهجياً"
                ],
                en: [
                    "Laboratory notebooks and peer-reviewed academic journal articles",
                    "Fictional literary novels derived from historical folklore",
                    "Editorial dialogue columns conveying personal viewpoints",
                    "Subjective daily journals lacking systematic documentation"
                ]
            },
            correct: 0,
            hint: {
                ar: "تشمل نماذج الكتابة العلمية المذكورة بالسلايد: دفاتر المختبر (Lab notebook)، تقارير المشاريع، مقالات المجلات الأكاديمية، والملصقات.",
                en: "Recognized forms listed in the slides include laboratory notebooks, academic journal articles, project reports, posters, and books."
            }
        },
        {
            q: {
                ar: "أي من العناصر التالية لا يعتبر من أمثلة الكتابة والوثائق العلمية الموضحة في السلايدات؟",
                en: "Which of the following is NOT an example of scientific writing mediums illustrated in the slides?"
            },
            opts: {
                ar: [
                    "القصائد الشعرية الوجدانية والمذكرات الصحفية غير المنهجية",
                    "الملصقات العلمية والكتب التخصصية المعروضة في المؤتمرات",
                    "الأوراق البحثية وتقارير المشاريع ودفاتر المختبرات الميدانية",
                    "المقالات الصادرة في المجلات الأكاديمية والبرديات الأثرية"
                ],
                en: [
                    "Sentimental poetry collections and informal press memoirs",
                    "Scientific posters and specialized books in conferences",
                    "Peer-reviewed papers, project reports, and laboratory notebooks",
                    "Academic journal articles and ancient Egyptian papyrus texts"
                ]
            },
            correct: 0,
            hint: {
                ar: "الأشعار والمذكرات الشخصية ليست وثائق علمية، بينما البردي، المجلات، الملصقات، الدفاتر، والأوراق البحثية كلها وثائق علمية معتمدة.",
                en: "Poetry and personal memoirs do not constitute formal scientific writing; posters, articles, papyrus, and lab notebooks do."
            }
        },

        // --- 5. الجذور التاريخية: مصر القديمة والبردي ---
        {
            q: {
                ar: "أين تم توثيق واكتشاف استخدام الحبر مع فُرَش وأقلام القصب في التدوين لأول مرة في التاريخ؟",
                en: "Where was writing in ink using reed brushes and pens first historically identified?"
            },
            opts: {
                ar: [
                    "في مصر القديمة على أوراق البردي",
                    "في بلاد الإغريق على الألواح الخشبية",
                    "في الإمبراطورية الرومانية على الجلود",
                    "في بلاد الرافدين على الألواح الفخارية"
                ],
                en: [
                    "In ancient Egypt upon papyrus sheets",
                    "In ancient Greece on wooden tablets",
                    "In the Roman Empire using treated vellum",
                    "In ancient Mesopotamia on clay tablets"
                ]
            },
            correct: 0,
            hint: {
                ar: "نص السلايد رقم 9: 'Writing in ink using reed brushes and pens is first found in Egypt'.",
                en: "Slide 9 explicitly verifies that writing in ink using reed brushes and pens was first found in Egypt."
            }
        },
        {
            q: {
                ar: "ارتبط ظهور الحضارات الإنسانية المتقدمة بعنصر محوري ميز تطورها، وهو:",
                en: "The emergence of advanced human civilizations was historically marked by:"
            },
            opts: {
                ar: [
                    "الاستخدام الواسع والمكثف لتدوين وحفظ السجلات بما في ذلك الكتابة",
                    "الاعتماد الكامل على النقل الشفهي للعلوم ومنع التوثيق الحبري",
                    "تجنب بناء المؤسسات المعقدة والعودة للنمط المعيشي البدائي",
                    "إلغاء القوانين المنظمة والتخلي عن الفنون والعلوم المكتوبة"
                ],
                en: [
                    "Extensive use of systematic record-keeping, including writing",
                    "Total reliance on oral transmission while banning written ink",
                    "Avoidance of structured institutions in favor of tribal life",
                    "Abolition of regulatory laws and abandonment of written sciences"
                ]
            },
            correct: 0,
            hint: {
                ar: "تُعرَّف الحضارة (Civilization) بأنها حالة تطور تبرز عبر التقدم في العلوم والفنون و'الاستخدام المكثف لحفظ السجلات بما فيها الكتابة'.",
                en: "Civilization is formally defined as being marked by progress in arts and sciences and extensive record-keeping, including writing."
            }
        },
        {
            q: {
                ar: "تعد البرديات المصرية القديمة (Egyptian papyrus) من أقدم الشواهد التاريخية المادية على الكتابة والتوثيق.",
                en: "Ancient Egyptian papyri represent some of the earliest physical historical evidence of written documentation."
            },
            opts: {
                ar: ["صح", "خطأ"],
                en: ["True", "False"]
            },
            correct: 0,
            hint: {
                ar: "صح، حيث عكست الصور بالسلايد نماذج لبرديات مصرية قديمة توثق حفظ المعارف العلمية والطبية.",
                en: "True. Ancient Egyptian papyrus stands as iconic tangible evidence of the origins of written records."
            }
        },

        // --- 6. دوافع الكتابة (Why Write?) ---
        {
            q: {
                ar: "أي من العوامل الآتية يعد دافعاً أكاديمياً ورئيسياً لممارسة الكتابة العلمية (Why Write)؟",
                en: "Which of the following is considered a primary motivation for engaging in scientific writing?"
            },
            opts: {
                ar: [
                    "الترقي الوظيفي والتأهل للمنح والمساهمة في اعتماد المؤسسة",
                    "تحقيق الشهرة الفورية والتواجد اليومي في وسائل الإعلام",
                    "تجنب قراءة الأدبيات السابقة والاكتفاء بالتجارب السريعة",
                    "الابتعاد التام عن مراجعة الأقران وتفادي النقد الأكاديمي"
                ],
                en: [
                    "Career promotion, securing grants, and institutional accreditation",
                    "Achieving immediate public fame on entertainment media channels",
                    "Bypassing previous literature reviews to conduct quick tests",
                    "Avoiding peer reviews altogether to eliminate academic critique"
                ]
            },
            correct: 0,
            hint: {
                ar: "تشمل دوافع الكتابة: الترقي المهني (Advance professionally)، نيل المنح (Grants)، اعتماد المؤسسة، وإفادة التخصص.",
                en: "Core motivations explicitly listed are professional advancement, grant eligibility, institutional contribution, and field enrichment."
            }
        },
        {
            q: {
                ar: "كيف تسهم الكتابة العلمية في تطوير الممارسة السريرية والطبية للرعاية الصحية؟",
                en: "How does scientific writing contribute to improving healthcare and clinical practice?"
            },
            opts: {
                ar: [
                    "ترجمة نتائج العلوم الأساسية والمختبرية وتطبيقها في المجال السريري",
                    "استبدال الأدوية المثبتة بمركبات مجهولة دون اختبارات معملية",
                    "إلغاء الحاجة لتدريب الصيادلة والأطباء على البروتوكولات المعتمدة",
                    "حصر العلاجات الطبية داخل المعامل ومنع خروجها إلى المستشفيات"
                ],
                en: [
                    "Translating basic laboratory science into clinical practice",
                    "Replacing proven therapies with untested empirical compounds",
                    "Eliminating the training requirements for clinicians and pharmacists",
                    "Confining therapies to bench science and barring hospital usage"
                ]
            },
            correct: 0,
            hint: {
                ar: "نص السلايد على: 'Improve practice (eg, primary care’s role in translating basic science to clinical)'.",
                en: "Scientific writing facilitates improving practice by translating basic scientific discoveries into clinical patient care."
            }
        },

        // --- 7. معوقات الكتابة والتعامل مع الرفض (Barriers & Solutions) ---
        {
            q: {
                ar: "ما هي المعوقات الثلاثة الأكثر شيوعاً التي تعيق الباحثين عن البدء في الكتابة العلمية؟",
                en: "What are the three most common barriers hindering researchers from scientific writing?"
            },
            opts: {
                ar: [
                    "ضيق الوقت، وجهل خطوات النشر، والخوف من الرفض والنقد",
                    "وفرة المصادر، وسهولة النشر، وانعدام الرقابة الأكاديمية",
                    "وفرة التمويل المالي، وضغط المؤسسة، وغياب النقد العلمي",
                    "البساطة الزائدة في الكتابة، وسرعة النتائج، وكثرة المجلات"
                ],
                en: [
                    "Lack of time, unfamiliarity with process, and fear of rejection",
                    "Excessive resources, easy publishing, and zero scrutiny",
                    "Surplus funding, institutional ease, and lack of critique",
                    "Extreme writing simplicity, rapid findings, and too many journals"
                ]
            },
            correct: 0,
            hint: {
                ar: "المعوقات الشائعة (Common Barriers) بالسلايد هي: Lack of time, Unfamiliarity with the process, and Bad experiences (rejection & criticism).",
                en: "The documented barriers are: lack of time, unfamiliarity with the workflow, and past discouraging rejections."
            }
        },
        {
            q: {
                ar: "ما هي النصيحة المنهجية التي تقدمها المادة للتعامل مع واقعة 'رفض الأوراق البحثية' (Rejection)؟",
                en: "What methodological advice is emphasized regarding research paper rejection?"
            },
            opts: {
                ar: [
                    "الجميع يواجه الرفض بلا استثناء ولكن المثابرة والإصرار يؤتي ثماره",
                    "التوقف النهائي عن الكتابة لأن الرفض يعني عدم صلاحية الباحث",
                    "الامتناع عن تصحيح الورقة وإرسالها لنفس المجلة دون تعديل",
                    "تجاهل آراء المحكمين ونشر الأرقام غير المكتملة في الصحف"
                ],
                en: [
                    "Everyone experiences rejection, but persistence inevitably pays off",
                    "Quitting writing entirely because rejection signals scientific failure",
                    "Resubmitting to the exact journal without addressing comments",
                    "Disregarding peer review and publishing raw drafts on social blogs"
                ]
            },
            correct: 0,
            hint: {
                ar: "تؤكد المادة: 'Everyone gets rejected – but persistence pays' مع الاعتماد على استراتيجيات التخطيط المناسبة.",
                en: "The curriculum highlights: 'Everyone gets rejected – but persistence pays', reinforcing resilience and systematic planning."
            }
        },
        {
            q: {
                ar: "يعد الرفض الأكاديمي حدثاً نادراً يقتصر فقط على الأبحاث الضعيفة وغير المتقنة.",
                en: "Academic rejection is a rare occurrence confined exclusively to flawed research studies."
            },
            opts: {
                ar: ["صح", "خطأ"],
                en: ["True", "False"]
            },
            correct: 1,
            hint: {
                ar: "خطأ. الرفض تجربة يمر بها جميع العلماء (Everyone gets rejected)، وتجاوزها يتطلب المثابرة والتطوير المستمر.",
                en: "False. The course explicitly states that everyone experiences rejection, making resilience and persistence fundamental."
            }
        },

        // --- 8. خطوات المنهج العلمي (The Scientific Method) ---
        {
            q: {
                ar: "ما هو الترتيب المنطقي الصحيح للخطوات الثلاث الأولى في المنهج العلمي (Scientific method)؟",
                en: "What is the correct sequence of the first three steps in the Scientific Method?"
            },
            opts: {
                ar: [
                    "تحديد المشكلة، ثم إجراء الملاحظات والبحث، ثم صياغة الفرضية",
                    "صياغة الفرضية، ثم إجراء التجربة، ثم تحديد تساؤل المشكلة",
                    "جمع البيانات، ثم كتابة الاستنتاج، ثم البدء بالملاحظة",
                    "إجراء التجربة مباشرة، ثم استخلاص النتائج، ثم طرح التساؤل"
                ],
                en: [
                    "Problem/Question, Observation/Research, Formulate Hypothesis",
                    "Formulate Hypothesis, Experiment, Define the Problem",
                    "Collect Data, Write Conclusion, Begin Observations",
                    "Conduct Experiment, Gather Results, Define Question"
                ]
            },
            correct: 0,
            hint: {
                ar: "يبدأ المنهج العلمي بـ: Problem/Question $\\leftarrow$ Observation/Research $\\leftarrow$ Formulate a Hypothesis.",
                en: "The classical workflow begins with: Problem/Question $\\to$ Observation/Research $\\to$ Formulate a Hypothesis."
            }
        },
        {
            q: {
                ar: "ما هي الخطوة الختامية في المنهج العلمي والتي تتجلى فيها وظيفة الكتابة العلمية بشكل مباشر؟",
                en: "What is the final step in the Scientific Method where scientific writing functions directly?"
            },
            opts: {
                ar: [
                    "مشاركة وتوصيل النتائج إلى الآخرين (Communicate the Results)",
                    "صياغة التساؤل المبدئي للبحث (Formulate the Question)",
                    "إعداد أدوات المختبر والتجهيز الكيميائي (Lab Preparation)",
                    "تكرار قياس النتائج دون تدوينها (Unrecorded Replication)"
                ],
                en: [
                    "Communicating the Results to the community",
                    "Formulating the initial research Question",
                    "Preparing laboratory apparatus and reagents",
                    "Unrecorded replication of experimental trials"
                ]
            },
            correct: 0,
            hint: {
                ar: "الخطوة السابعة والأخيرة بالسلايد رقم 14 هي 'Communicate the Results'، وهنا يأتي دور الكتابة العلمية لإيصال النتائج.",
                en: "The 7th and ultimate step of the scientific method is 'Communicate the Results', performed via written manuscripts."
            }
        },
        {
            q: {
                ar: "في سياق المنهج العلمي، تأتي خطوة 'جمع وتحليل النتائج' قبل البدء في تصميم وإجراء التجربة المعملية.",
                en: "In the Scientific Method, 'collecting and analyzing results' precedes conducting the experiment."
            },
            opts: {
                ar: ["صح", "خطأ"],
                en: ["True", "False"]
            },
            correct: 1,
            hint: {
                ar: "خطأ. إجراء التجربة (Experiment) يسبق جمع البيانات وتحليلها (Collect and Analyze Results).",
                en: "False. You must design and execute the 'Experiment' before you can 'Collect and Analyze Results'."
            }
        },

        // --- 9. محركات البحث وقاعدة بيانات ScienceDirect ---
        {
            q: {
                ar: "أي من المنصات الآتية يعد محرك بحث مخصصاً للأدبيات الطبية الحيوية مدعوماً من المكتبة الوطنية للطب؟",
                en: "Which platform is a dedicated biomedical literature engine supported by the National Library of Medicine?"
            },
            opts: {
                ar: [
                    "محرك بحث ببميد (PubMed)",
                    "موقع ويكيبيديا العام (Wikipedia)",
                    "شبكة لينكد إن المهنية (LinkedIn)",
                    "محرك ياهو الإخباري العام (Yahoo News)"
                ],
                en: [
                    "PubMed Biomedical Engine",
                    "Public Wikipedia Platform",
                    "LinkedIn Professional Network",
                    "Yahoo General News Portal"
                ]
            },
            correct: 0,
            hint: {
                ar: "سلايد 17 يوضح واجهة PubMed التابع لـ NCBI وNational Library of Medicine ويضم ملايين الاستشهادات الحيوية والطبية.",
                en: "PubMed is the premier biomedical search platform maintained by the US National Library of Medicine (NLM)."
            }
        },
        {
            q: {
                ar: "ما هي الحقول الأساسية التي يمكن إدخال أحدها على الأقل لإجراء بحث سريع (Quick Search) في ScienceDirect؟",
                en: "Which fields can be entered (at least one) to initiate a Quick Search on ScienceDirect?"
            },
            opts: {
                ar: [
                    "الكلمات المفتاحية، أو اسم المؤلف، أو عنوان المجلة/الكتاب",
                    "رقم بطاقة الهوية، أو البريد الشخصي، أو كود الطالب",
                    "تكلفة البحث المالية، أو عدد المراجع، أو اسم دار الطباعة",
                    "اسم الجامعة المانحة للدرجة، أو التقدير التراكمي للباحث"
                ],
                en: [
                    "Keywords, an author name, or journal/book title",
                    "Personal national ID, email address, or student code",
                    "Financial project budget, citation count, or printer name",
                    "Degree-granting university, or author graduation GPA"
                ]
            },
            correct: 0,
            hint: {
                ar: "أوضح سلايد 20 أن البحث السريع يتطلب إدخال واحد على الأقل من: (Keywords, An author name, Or the title of a journal or book).",
                en: "Quick Search on ScienceDirect requires at least one of: Keywords, Author name, or Journal/Book title."
            }
        },
        {
            q: {
                ar: "تتيح قاعدة بيانات ScienceDirect للباحث إمكانية تصفية وتنقيح النتائج (Filter afterwards) بعد إجراء البحث السريع.",
                en: "ScienceDirect allows researchers to filter and refine results after performing a quick search."
            },
            opts: {
                ar: ["صح", "خطأ"],
                en: ["True", "False"]
            },
            correct: 0,
            hint: {
                ar: "صح. ينص سلايد 20 صراحة: 'With a quick search you can filter afterwards' لتضييق نطاق النتائج وتحديد المطلوب.",
                en: "True. Slide 20 explicitly confirms: 'With a quick search you can filter afterwards'."
            }
        },
        {
            q: {
                ar: "بالإضافة إلى إمكانية إجراء بحث سريع وبحث متقدم، ماذا تتيح منصة ScienceDirect للباحثين أيضاً؟",
                en: "Besides quick and advanced searches, what feature does ScienceDirect offer to users?"
            },
            opts: {
                ar: [
                    "تصفح المجلات والكتب العلمية المتخصصة مباشرة (Browse)",
                    "تحرير وحذف المقالات المنشورة للباحثين الآخرين دون إذن",
                    "إجراء تجارب معملية افتراضية ذاتية التفاعل داخل الموقع",
                    "بيع وشراء المستحضرات الصيدلانية مباشرة بين المستخدمين"
                ],
                en: [
                    "Browsing directly through specialized journals and books",
                    "Editing and deleting peers' published papers without consent",
                    "Conducting live virtual automated bench assays inside the site",
                    "Direct commercial trade of pharmaceutical goods between users"
                ]
            },
            correct: 0,
            hint: {
                ar: "يوضح سلايد 19: 'you can perform quick and advanced searches, as well as browse through journals & books'.",
                en: "ScienceDirect features browsing capabilities across its extensive catalog of peer-reviewed journals and books."
            }
        }
    ]
});