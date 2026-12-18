# Database Rules

## 1. Scope
لا توجد قاعدة بيانات.

## 2. Required Patterns
- تخزين المحتوى القابل للتعديل في JSON files فقط.
- الحفاظ على schema بسيط وواضح.

## 3. Prohibited Patterns
- أي DB محلية/سحابية.
- أي ORM/migrations.

## 4. Conventions
- `data/business.json` object واحد.
- `data/links.json` array من LinkItem.

## 5. Security and Failure Handling
- لا بيانات مستخدمين.
- لا PII تجمعه الصفحة.

## 6. Testing and Verification
- التحقق من JSON validity وschema يدوياً/بسكريبت خفيف اختياري.

## 7. Exceptions and Change Gate
غير مسموح إلا بتغيير PRD صريح.
