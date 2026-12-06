# Ahmed Mahmoud | Football Analyst — Sahib Aldaftar | The Analyst

الرابط العام المنشور على الإنترنت:
**https://ahmedmmahmoud460-hub.github.io/**

بورتفوليو تحليل كرة القدم للأستاذ **أحمد محمود (صاحب الدفتر | The Analyst)** بالأقسام الأربعة الرسمية:
1. **تقارير المدرب — Coach Reports** (`/coach-reports/:slug`)
2. **التحليلات التكتيكية — Tactical Analysis** (`/tactical-analysis/:slug`)
3. **تقارير البيانات — Data Reports** (`/data-reports/:slug`)
4. **تحليل اللاعبين — Player Analysis** (`/player-analysis/:slug`)

---

## طريقة تحديث الموقع مستقبلًا (إضافة تقارير أو فيديوهات أو قيم xG)

1. أضف ملفاتك الجديدة (فيديوهات `.mp4` أو صور أو ملفات `.pdf`) داخل المجلد المناسب في `public/media/`.
2. افتح الملف `src/data/realPortfolioData.ts` وأضف التقرير أو الفيديو أو قيمة `xG` الحقيقية للاعبين (غيّر `xgValue: null` إلى القيمة مثل `'0.72'`).
3. شغّل هذه الأوامر الثلاثة من مجلد `D:\once\portfolio`:

```bash
git add .
git commit -m "Add new match report / data"
git push
```

سيقوم **GitHub Actions** تلقائيًا خلال دقيقتين ببناء الموقع وتحديثه على الرابط العام `https://ahmedmmahmoud460-hub.github.io/`.
