import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const localesDir = path.join(__dirname, '..', 'src', 'i18n', 'locales');

const KEYS = {
    title: 'Your Page access is restricted.',
    description:
        'We found activity on your Page that may not follow our Community Standards, including our Intellectual Property policies. Access will remain limited until this review is complete.',
    protection: "We've applied additional protections while your Page is under review.",
    process: 'Next, confirm that you manage this Page and submit a request for review.',
    restricted: 'Access to your Page was restricted on',
    continue: 'Continue'
};

const PATCHES = {
    es: {
        [KEYS.title]: 'El acceso a tu Página está restringido.',
        [KEYS.description]:
            'Encontramos actividad en tu Página que podría no cumplir nuestras Normas comunitarias, incluidas las políticas de propiedad intelectual. El acceso permanecerá limitado hasta que finalice esta revisión.',
        [KEYS.protection]: 'Hemos aplicado protecciones adicionales mientras tu Página está en revisión.',
        [KEYS.process]: 'A continuación, confirma que administras esta Página y envía una solicitud de revisión.',
        [KEYS.restricted]: 'El acceso a tu Página se restringió el',
        [KEYS.continue]: 'Continuar'
    },
    fr: {
        [KEYS.title]: 'L’accès à votre Page est restreint.',
        [KEYS.description]:
            'Nous avons détecté une activité sur votre Page susceptible de ne pas respecter nos Standards de la communauté, y compris nos politiques de propriété intellectuelle. L’accès restera limité jusqu’à la fin de cet examen.',
        [KEYS.protection]: 'Nous avons appliqué des protections supplémentaires pendant l’examen de votre Page.',
        [KEYS.process]: 'Ensuite, confirmez que vous gérez cette Page et envoyez une demande d’examen.',
        [KEYS.restricted]: 'L’accès à votre Page a été restreint le',
        [KEYS.continue]: 'Continuer'
    },
    de: {
        [KEYS.title]: 'Der Zugriff auf Ihre Seite ist eingeschränkt.',
        [KEYS.description]:
            'Wir haben auf Ihrer Seite Aktivitäten festgestellt, die möglicherweise nicht unseren Community-Standards entsprechen, einschließlich unserer Richtlinien zum geistigen Eigentum. Der Zugriff bleibt bis zum Abschluss dieser Prüfung eingeschränkt.',
        [KEYS.protection]: 'Wir haben zusätzliche Schutzmaßnahmen angewendet, während Ihre Seite geprüft wird.',
        [KEYS.process]: 'Bestätigen Sie als Nächstes, dass Sie diese Seite verwalten, und senden Sie eine Prüfungsanfrage.',
        [KEYS.restricted]: 'Der Zugriff auf Ihre Seite wurde eingeschränkt am',
        [KEYS.continue]: 'Weiter'
    },
    it: {
        [KEYS.title]: 'L’accesso alla tua Pagina è limitato.',
        [KEYS.description]:
            'Abbiamo rilevato attività sulla tua Pagina che potrebbero non rispettare gli Standard della community, comprese le nostre norme sulla proprietà intellettuale. L’accesso resterà limitato fino al termine di questa revisione.',
        [KEYS.protection]: 'Abbiamo applicato protezioni aggiuntive mentre la tua Pagina è in fase di revisione.',
        [KEYS.process]: 'Successivamente, conferma di gestire questa Pagina e invia una richiesta di revisione.',
        [KEYS.restricted]: 'L’accesso alla tua Pagina è stato limitato il',
        [KEYS.continue]: 'Continua'
    },
    pt: {
        [KEYS.title]: 'O acesso à sua Página está restrito.',
        [KEYS.description]:
            'Encontramos atividade na sua Página que pode não estar de acordo com os nossos Padrões da Comunidade, incluindo as políticas de Propriedade Intelectual. O acesso permanecerá limitado até que esta análise seja concluída.',
        [KEYS.protection]: 'Aplicamos proteções adicionais enquanto sua Página está em análise.',
        [KEYS.process]: 'Em seguida, confirme que você gerencia esta Página e envie uma solicitação de análise.',
        [KEYS.restricted]: 'O acesso à sua Página foi restrito em',
        [KEYS.continue]: 'Continuar'
    },
    zh: {
        [KEYS.title]: '您的主页访问权限已受到限制。',
        [KEYS.description]:
            '我们发现您的主页上可能存在不符合社区守则（包括知识产权政策）的活动。在审核完成之前，访问权限将继续受到限制。',
        [KEYS.protection]: '在主页审核期间，我们已启用额外保护措施。',
        [KEYS.process]: '接下来，请确认您管理此主页并提交审核申请。',
        [KEYS.restricted]: '您的主页访问权限已于以下日期受到限制',
        [KEYS.continue]: '继续'
    },
    'zh-tw': {
        [KEYS.title]: '您的粉絲專頁存取權限已受到限制。',
        [KEYS.description]:
            '我們發現您的粉絲專頁上可能存在不符合社群守則（包括智慧財產權政策）的活動。在審核完成之前，存取權限將持續受到限制。',
        [KEYS.protection]: '在粉絲專頁審核期間，我們已啟用額外保護措施。',
        [KEYS.process]: '接下來，請確認您管理此粉絲專頁並提交審核申請。',
        [KEYS.restricted]: '您的粉絲專頁存取權限已於以下日期受到限制',
        [KEYS.continue]: '繼續'
    },
    ja: {
        [KEYS.title]: 'ページへのアクセスは制限されています。',
        [KEYS.description]:
            'あなたのページで、コミュニティ規定（知的財産権に関するポリシーを含む）に違反している可能性のあるアクティビティが見つかりました。この審査が完了するまで、アクセスは制限されたままになります。',
        [KEYS.protection]: 'ページの審査中、追加の保護を適用しました。',
        [KEYS.process]: '次に、このページを管理していることを確認し、審査をリクエストしてください。',
        [KEYS.restricted]: 'ページへのアクセスが制限された日：',
        [KEYS.continue]: '続行'
    },
    ko: {
        [KEYS.title]: '페이지 접근이 제한되었습니다.',
        [KEYS.description]:
            '회원님의 페이지에서 커뮤니티 규정(지적 재산권 정책 포함)을 준수하지 않을 수 있는 활동을 발견했습니다. 검토가 완료될 때까지 접근이 제한됩니다.',
        [KEYS.protection]: '페이지 검토 기간 동안 추가 보호 조치를 적용했습니다.',
        [KEYS.process]: '다음으로, 회원님이 이 페이지를 관리하고 있음을 확인하고 검토를 요청하세요.',
        [KEYS.restricted]: '페이지 접근이 제한된 날짜:',
        [KEYS.continue]: '계속'
    },
    ar: {
        [KEYS.title]: 'تم تقييد الوصول إلى صفحتك.',
        [KEYS.description]:
            'وجدنا نشاطًا على صفحتك قد لا يتوافق مع معايير المجتمع لدينا، بما في ذلك سياسات الملكية الفكرية. سيظل الوصول مقيدًا حتى اكتمال هذه المراجعة.',
        [KEYS.protection]: 'لقد طبقنا إجراءات حماية إضافية أثناء مراجعة صفحتك.',
        [KEYS.process]: 'بعد ذلك، أكّد أنك تدير هذه الصفحة وأرسل طلب مراجعة.',
        [KEYS.restricted]: 'تم تقييد الوصول إلى صفحتك في',
        [KEYS.continue]: 'متابعة'
    },
    ru: {
        [KEYS.title]: 'Доступ к вашей Странице ограничен.',
        [KEYS.description]:
            'Мы обнаружили на вашей Странице активность, которая может не соответствовать нашим Стандартам сообщества, включая политику в отношении интеллектуальной собственности. Доступ останется ограниченным до завершения проверки.',
        [KEYS.protection]: 'Мы применили дополнительные меры защиты, пока ваша Страница находится на проверке.',
        [KEYS.process]: 'Далее подтвердите, что вы управляете этой Страницей, и отправьте запрос на проверку.',
        [KEYS.restricted]: 'Доступ к вашей Странице был ограничен',
        [KEYS.continue]: 'Продолжить'
    },
    uk: {
        [KEYS.title]: 'Доступ до вашої Сторінки обмежено.',
        [KEYS.description]:
            'Ми виявили на вашій Сторінці дії, які можуть не відповідати нашим Стандартам спільноти, зокрема політиці щодо інтелектуальної власності. Доступ залишатиметься обмеженим до завершення перевірки.',
        [KEYS.protection]: 'Ми застосували додатковий захист, поки ваша Сторінка перебуває на перевірці.',
        [KEYS.process]: 'Далі підтвердьте, що ви керуєте цією Сторінкою, і надішліть запит на перевірку.',
        [KEYS.restricted]: 'Доступ до вашої Сторінки було обмежено',
        [KEYS.continue]: 'Продовжити'
    },
    pl: {
        [KEYS.title]: 'Dostęp do Twojej Strony jest ograniczony.',
        [KEYS.description]:
            'Wykryliśmy na Twojej Stronie aktywność, która może być niezgodna z naszymi Standardami społeczności, w tym z zasadami dotyczącymi własności intelektualnej. Dostęp pozostanie ograniczony do zakończenia tej weryfikacji.',
        [KEYS.protection]: 'Zastosowaliśmy dodatkowe zabezpieczenia, dopóki Twoja Strona jest weryfikowana.',
        [KEYS.process]: 'Następnie potwierdź, że zarządzasz tą Stroną, i prześlij prośbę o weryfikację.',
        [KEYS.restricted]: 'Dostęp do Twojej Strony został ograniczony w dniu',
        [KEYS.continue]: 'Kontynuuj'
    },
    tr: {
        [KEYS.title]: 'Sayfanıza erişim kısıtlandı.',
        [KEYS.description]:
            'Sayfanızda, Fikri Mülkiyet politikalarımız da dahil olmak üzere Topluluk Standartlarımıza uymayabilecek etkinlikler tespit ettik. Bu inceleme tamamlanana kadar erişim kısıtlı kalacaktır.',
        [KEYS.protection]: 'Sayfanız incelenirken ek korumalar uyguladık.',
        [KEYS.process]: 'Ardından bu Sayfayı yönettiğinizi onaylayın ve inceleme talebi gönderin.',
        [KEYS.restricted]: 'Sayfanıza erişim şu tarihte kısıtlandı:',
        [KEYS.continue]: 'Devam'
    },
    he: {
        [KEYS.title]: 'הגישה לדף שלך הוגבלה.',
        [KEYS.description]:
            'מצאנו בדף שלך פעילות שעשויה שלא לעמוד בסטנדרטים הקהילתיים שלנו, כולל מדיניות הקניין הרוחני. הגישה תישאר מוגבלת עד להשלמת הבדיקה.',
        [KEYS.protection]: 'החלנו הגנות נוספות בזמן שהדף שלך בבדיקה.',
        [KEYS.process]: 'לאחר מכן, אשר שאתה מנהל את הדף הזה ושלח בקשה לבדיקה.',
        [KEYS.restricted]: 'הגישה לדף שלך הוגבלה ב-',
        [KEYS.continue]: 'המשך'
    },
    nl: {
        [KEYS.title]: 'De toegang tot je Pagina is beperkt.',
        [KEYS.description]:
            'We hebben activiteit op je Pagina gevonden die mogelijk niet voldoet aan onze Community-normen, inclusief ons beleid inzake intellectueel eigendom. De toegang blijft beperkt totdat deze beoordeling is afgerond.',
        [KEYS.protection]: 'We hebben extra beveiligingen toegepast terwijl je Pagina wordt beoordeeld.',
        [KEYS.process]: 'Bevestig vervolgens dat jij deze Pagina beheert en dien een verzoek tot beoordeling in.',
        [KEYS.restricted]: 'De toegang tot je Pagina is beperkt op',
        [KEYS.continue]: 'Doorgaan'
    },
    id: {
        [KEYS.title]: 'Akses ke Halaman Anda dibatasi.',
        [KEYS.description]:
            'Kami menemukan aktivitas di Halaman Anda yang mungkin tidak sesuai dengan Standar Komunitas kami, termasuk kebijakan Kekayaan Intelektual. Akses akan tetap dibatasi hingga peninjauan ini selesai.',
        [KEYS.protection]: 'Kami telah menerapkan perlindungan tambahan selama Halaman Anda ditinjau.',
        [KEYS.process]: 'Selanjutnya, konfirmasikan bahwa Anda mengelola Halaman ini dan kirim permintaan peninjauan.',
        [KEYS.restricted]: 'Akses ke Halaman Anda dibatasi pada',
        [KEYS.continue]: 'Lanjutkan'
    },
    th: {
        [KEYS.title]: 'การเข้าถึงเพจของคุณถูกจำกัด',
        [KEYS.description]:
            'เราพบกิจกรรมบนเพจของคุณที่อาจไม่เป็นไปตามมาตรฐานชุมชน รวมถึงนโยบายทรัพย์สินทางปัญญา การเข้าถึงจะยังถูกจำกัดจนกว่าการตรวจสอบนี้จะเสร็จสิ้น',
        [KEYS.protection]: 'เราได้ใช้การป้องกันเพิ่มเติมในระหว่างที่เพจของคุณอยู่ระหว่างการตรวจสอบ',
        [KEYS.process]: 'ขั้นตอนถัดไป โปรดยืนยันว่าคุณจัดการเพจนี้และส่งคำขอให้ตรวจสอบ',
        [KEYS.restricted]: 'การเข้าถึงเพจของคุณถูกจำกัดเมื่อ',
        [KEYS.continue]: 'ดำเนินการต่อ'
    },
    ms: {
        [KEYS.title]: 'Akses ke Halaman anda telah dihadkan.',
        [KEYS.description]:
            'Kami menemui aktiviti pada Halaman anda yang mungkin tidak mematuhi Piawaian Komuniti kami, termasuk dasar Harta Intelek. Akses akan kekal terhad sehingga semakan ini selesai.',
        [KEYS.protection]: 'Kami telah menggunakan perlindungan tambahan semasa Halaman anda disemak.',
        [KEYS.process]: 'Seterusnya, sahkan bahawa anda mengurus Halaman ini dan hantar permintaan semakan.',
        [KEYS.restricted]: 'Akses ke Halaman anda telah dihadkan pada',
        [KEYS.continue]: 'Teruskan'
    },
    fil: {
        [KEYS.title]: 'Naka-restrict ang access sa iyong Page.',
        [KEYS.description]:
            'May nahanap kaming aktibidad sa iyong Page na maaaring hindi sumusunod sa aming Community Standards, kabilang ang mga patakaran sa Intellectual Property. Mananatiling limitado ang access hanggang matapos ang review na ito.',
        [KEYS.protection]: 'Naglagay kami ng karagdagang proteksyon habang nire-review ang iyong Page.',
        [KEYS.process]: 'Sunod, kumpirmahin na pinamamahalaan mo ang Page na ito at magsumite ng kahilingan para sa review.',
        [KEYS.restricted]: 'Na-restrict ang access sa iyong Page noong',
        [KEYS.continue]: 'Magpatuloy'
    },
    hi: {
        [KEYS.title]: 'आपके पेज तक पहुंच प्रतिबंधित है.',
        [KEYS.description]:
            'हमें आपके पेज पर ऐसी गतिविधि मिली है जो हमारे सामुदायिक मानकों का पालन नहीं कर सकती, जिसमें बौद्धिक संपदा नीतियां शामिल हैं। यह समीक्षा पूरी होने तक पहुंच सीमित रहेगी।',
        [KEYS.protection]: 'जब आपका पेज समीक्षा में है, हमने अतिरिक्त सुरक्षा लागू की है।',
        [KEYS.process]: 'इसके बाद पुष्टि करें कि आप इस पेज का प्रबंधन करते हैं और समीक्षा का अनुरोध भेजें।',
        [KEYS.restricted]: 'आपके पेज तक पहुंच इस तिथि को प्रतिबंधित की गई',
        [KEYS.continue]: 'जारी रखें'
    },
    ro: {
        [KEYS.title]: 'Accesul la Pagina ta este restricționat.',
        [KEYS.description]:
            'Am detectat activitate pe Pagina ta care ar putea să nu respecte Standardele comunității, inclusiv politicile privind proprietatea intelectuală. Accesul va rămâne limitat până la finalizarea acestei examinări.',
        [KEYS.protection]: 'Am aplicat protecții suplimentare cât timp Pagina ta este în curs de examinare.',
        [KEYS.process]: 'În continuare, confirmă că tu administrezi această Pagină și trimite o cerere de examinare.',
        [KEYS.restricted]: 'Accesul la Pagina ta a fost restricționat pe',
        [KEYS.continue]: 'Continuă'
    },
    hu: {
        [KEYS.title]: 'Az Oldaladhoz való hozzáférés korlátozott.',
        [KEYS.description]:
            'Olyan tevékenységet találtunk az Oldaladon, amely nem feltétlenül felel meg a Közösségi irányelveknek, beleértve a szellemi tulajdonra vonatkozó szabályokat. A hozzáférés korlátozott marad a felülvizsgálat befejezéséig.',
        [KEYS.protection]: 'További védelmet alkalmaztunk, amíg az Oldalad felülvizsgálat alatt áll.',
        [KEYS.process]: 'Ezután erősítsd meg, hogy te kezeled ezt az Oldalt, és küldj felülvizsgálati kérelmet.',
        [KEYS.restricted]: 'Az Oldaladhoz való hozzáférés korlátozva lett ekkor:',
        [KEYS.continue]: 'Folytatás'
    },
    cs: {
        [KEYS.title]: 'Přístup ke vaší Stránce je omezen.',
        [KEYS.description]:
            'Na vaší Stránce jsme našli aktivitu, která nemusí být v souladu s našimi Komunitními standardy, včetně zásad duševního vlastnictví. Přístup zůstane omezený, dokud nebude tato kontrola dokončena.',
        [KEYS.protection]: 'Během kontroly vaší Stránky jsme uplatnili dodatečnou ochranu.',
        [KEYS.process]: 'Dále potvrďte, že tuto Stránku spravujete, a odešlete žádost o kontrolu.',
        [KEYS.restricted]: 'Přístup k vaší Stránce byl omezen dne',
        [KEYS.continue]: 'Pokračovat'
    },
    sv: {
        [KEYS.title]: 'Åtkomsten till din Sida är begränsad.',
        [KEYS.description]:
            'Vi hittade aktivitet på din Sida som kanske inte följer våra communitystandarder, inklusive våra policyer för immateriella rättigheter. Åtkomsten förblir begränsad tills den här granskningen är klar.',
        [KEYS.protection]: 'Vi har tillämpat extra skydd medan din Sida granskas.',
        [KEYS.process]: 'Bekräfta sedan att du hanterar den här Sidan och skicka en begäran om granskning.',
        [KEYS.restricted]: 'Åtkomsten till din Sida begränsades den',
        [KEYS.continue]: 'Fortsätt'
    },
    da: {
        [KEYS.title]: 'Adgangen til din Side er begrænset.',
        [KEYS.description]:
            'Vi har fundet aktivitet på din Side, som muligvis ikke overholder vores fællesskabsstandarder, herunder vores politikker for intellektuel ejendomsret. Adgangen forbliver begrænset, indtil denne gennemgang er afsluttet.',
        [KEYS.protection]: 'Vi har anvendt ekstra beskyttelse, mens din Side er under gennemgang.',
        [KEYS.process]: 'Bekræft derefter, at du administrerer denne Side, og send en anmodning om gennemgang.',
        [KEYS.restricted]: 'Adgangen til din Side blev begrænset den',
        [KEYS.continue]: 'Fortsæt'
    },
    no: {
        [KEYS.title]: 'Tilgangen til Siden din er begrenset.',
        [KEYS.description]:
            'Vi fant aktivitet på Siden din som kanskje ikke følger fellesskapsstandardene våre, inkludert retningslinjene for immaterielle rettigheter. Tilgangen forblir begrenset til denne gjennomgangen er fullført.',
        [KEYS.protection]: 'Vi har brukt ekstra beskyttelse mens Siden din er under gjennomgang.',
        [KEYS.process]: 'Bekreft deretter at du administrerer denne Siden, og send en forespørsel om gjennomgang.',
        [KEYS.restricted]: 'Tilgangen til Siden din ble begrenset den',
        [KEYS.continue]: 'Fortsett'
    },
    fi: {
        [KEYS.title]: 'Sivusi käyttöoikeutta on rajoitettu.',
        [KEYS.description]:
            'Havaitsimme Sivullasi toimintaa, joka ei ehkä noudata yhteisöstandardejamme, mukaan lukien immateriaalioikeuskäytäntömme. Käyttöoikeus pysyy rajoitettuna, kunnes tämä tarkistus on valmis.',
        [KEYS.protection]: 'Olemme ottaneet käyttöön lisäsuojauksia Sivusi tarkistuksen ajaksi.',
        [KEYS.process]: 'Vahvista seuraavaksi, että hallinnoit tätä Sivua, ja lähetä tarkistuspyyntö.',
        [KEYS.restricted]: 'Sivusi käyttöoikeutta rajoitettiin',
        [KEYS.continue]: 'Jatka'
    },
    el: {
        [KEYS.title]: 'Η πρόσβαση στη Σελίδα σας είναι περιορισμένη.',
        [KEYS.description]:
            'Εντοπίσαμε δραστηριότητα στη Σελίδα σας που ενδέχεται να μην συμμορφώνεται με τα Πρότυπα κοινότητας, συμπεριλαμβανομένων των πολιτικών πνευματικής ιδιοκτησίας. Η πρόσβαση θα παραμείνει περιορισμένη μέχρι την ολοκλήρωση αυτής της εξέτασης.',
        [KEYS.protection]: 'Εφαρμόσαμε πρόσθετη προστασία όσο η Σελίδα σας βρίσκεται υπό εξέταση.',
        [KEYS.process]: 'Στη συνέχεια, επιβεβαιώστε ότι διαχειρίζεστε αυτή τη Σελίδα και υποβάλετε αίτημα εξέτασης.',
        [KEYS.restricted]: 'Η πρόσβαση στη Σελίδα σας περιορίστηκε στις',
        [KEYS.continue]: 'Συνέχεια'
    },
    bg: {
        [KEYS.title]: 'Достъпът до вашата Страница е ограничен.',
        [KEYS.description]:
            'Открихме активност във вашата Страница, която може да не отговаря на нашите Общностни стандарти, включително политиките за интелектуална собственост. Достъпът ще остане ограничен до приключване на тази проверка.',
        [KEYS.protection]: 'Приложихме допълнителна защита, докато Страницата ви е в процес на проверка.',
        [KEYS.process]: 'След това потвърдете, че управлявате тази Страница, и изпратете заявка за проверка.',
        [KEYS.restricted]: 'Достъпът до вашата Страница беше ограничен на',
        [KEYS.continue]: 'Продължи'
    }
};

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const patchFile = (lang, dictionary) => {
    const filePath = path.join(localesDir, `${lang}.ts`);
    let content = fs.readFileSync(filePath, 'utf8');

    for (const [key, value] of Object.entries(dictionary)) {
        const quotedKey = JSON.stringify(key);
        const identifierKey = key === 'Continue' ? 'Continue' : null;
        const keyPattern = identifierKey
            ? `(?:${escapeRegExp(quotedKey)}|${identifierKey})`
            : escapeRegExp(quotedKey);
        const pattern = new RegExp(`([ \\t]${keyPattern}:\\s*)(?:"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*')`, 'g');
        const next = content.replace(pattern, `$1${JSON.stringify(value)}`);
        if (next === content) {
            console.warn(`  missing key in ${lang}: ${key.slice(0, 48)}`);
        }
        content = next;
    }

    fs.writeFileSync(filePath, content, 'utf8');
};

for (const [lang, dictionary] of Object.entries(PATCHES)) {
    patchFile(lang, dictionary);
    console.log(`patched ${lang}`);
}

console.log(`Done. ${Object.keys(PATCHES).length} locales refined.`);
