# Otopark Yönlendirme Projesi

İstanbul Kent Üniversitesi - Bilgisayar Mühendisliği  
Sayısal Mantık Devreleri - Proje 1


[**İnteraktif proje SUNUM**](https://uveystelli.github.io/otopark-yonlendirme-smt/)

[**CircuitVerse proje bağlantısı**](https://circuitverse.org/users/495576/projects/sayisal-mantik-devreleri-otopark-yonlendirme-devresi-85081b60-1d61-4eae-969a-50c5be592941)

## Grup üyeleri

- Uveys TELLİ
- Adel ABDULRAZZAQ
- Abdulazım ALHAMEDI
- Adham Mahmoud Hussein MOHAMED
- Mohamed Elnabawi Saad Ahmed SEWILAM

## 1. Problem analizi

Bu projede bir aracı açık veya kapalı otoparka yönlendiren bir devre tasarladık. Devre, otoparklarda boş yer olup olmadığına, aracın kapalı alana sığıp sığmadığına ve sürücünün tercihine göre karar veriyor.

Açık alanda yer varsa araç açık otoparka yönlendirilir. Fakat kapalı alanda da yer varsa, araç oraya sığıyorsa ve sürücü kapalı alanı tercih ediyorsa kapalı otopark gösterilir.

Açık alan dolu olduğunda, sürücü kapalı alanı tercih etmese bile kapalı alanda yer varsa ve araç sığıyorsa kapalı otopark gösterilir.

## 2. Giriş ve çıkışlar

| Değişken | 1 | 0 |
|---|---|---|
| A | Açık alanda yer var | Açık alan dolu |
| B | Kapalı alanda yer var | Kapalı alan dolu |
| C | Araç kapalı alana sığar | Araç kapalı alana sığmaz |
| D | Sürücü kapalı alanı tercih ediyor | Kapalı alanı tercih etmiyor |
| Y1 | Açık alan lambası yanar | Açık alan lambası sönük |
| Y2 | Kapalı alan lambası yanar | Kapalı alan lambası sönük |

## 3. Doğruluk tablosu

Dört girişimiz olduğu için 2⁴ = 16 farklı durum bulunuyor. Verilen kurallara göre her satır için Y1 ve Y2 değerlerini belirledik.

| m | A | B | C | D | Y1 | Y2 |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 1 | 0 | 0 |
| 2 | 0 | 0 | 1 | 0 | 0 | 0 |
| 3 | 0 | 0 | 1 | 1 | 0 | 0 |
| 4 | 0 | 1 | 0 | 0 | 0 | 0 |
| 5 | 0 | 1 | 0 | 1 | 0 | 0 |
| 6 | 0 | 1 | 1 | 0 | 0 | 1 |
| 7 | 0 | 1 | 1 | 1 | 0 | 1 |
| 8 | 1 | 0 | 0 | 0 | 1 | 0 |
| 9 | 1 | 0 | 0 | 1 | 1 | 0 |
| 10 | 1 | 0 | 1 | 0 | 1 | 0 |
| 11 | 1 | 0 | 1 | 1 | 1 | 0 |
| 12 | 1 | 1 | 0 | 0 | 1 | 0 |
| 13 | 1 | 1 | 0 | 1 | 1 | 0 |
| 14 | 1 | 1 | 1 | 0 | 1 | 0 |
| 15 | 1 | 1 | 1 | 1 | 0 | 1 |

## 4. Boolean denklemleri

Doğruluk tablosunda çıkışın 1 olduğu satırları aldık. Bu satırlarda 0 olan değişkenlerin tersini, 1 olan değişkenlerin kendisini yazdık. Daha sonra çarpım terimlerini topladık. Burada `'` işareti NOT işlemini gösteriyor.

**Y1:**

```text
Y1 = Σm(8, 9, 10, 11, 12, 13, 14)
Y1 = AB'C'D' + AB'C'D + AB'CD' + AB'CD + ABC'D' + ABC'D + ABCD'
```

**Y2:**

```text
Y2 = Σm(6, 7, 15)
Y2 = A'BCD' + A'BCD + ABCD
```

## 5. Karnaugh haritaları

Haritalarda satırlara AB, sütunlara CD yazdık. Sıralamayı 00, 01, 11, 10 şeklinde yaptık. Komşu 1'leri gruplandırıp değişen harfleri eledik.

### Y1 (Açık otopark)

![Y1 Karnaugh haritası](karnaugh-y1.png)

- 8, 9, 10, 11: A ve B sabit kalır. Sonuç AB'.
- 8, 9, 12, 13: A ve C sabit kalır. Sonuç AC'.
- 8, 10, 12, 14: A ve D sabit kalır. Sonuç AD'. Bu grupta haritanın sağ ve sol kenarları komşudur.

### Y2 (Kapalı otopark)

![Y2 Karnaugh haritası](karnaugh-y2.png)

- 6, 7: A, B ve C sabit kalır. Sonuç A'BC.
- 7, 15: B, C ve D sabit kalır. Sonuç BCD.

### Sadeleştirilmiş denklemler

```text
Y1 = AB' + AC' + AD'
Y2 = A'BC + BCD
```

## 6. CircuitVerse devresi

Elde ettiğimiz iki denklemi aynı devre üzerinde kurduk. Devrede 4 giriş, 4 NOT, 5 AND, 2 OR kapısı ve 2 çıkış bulunuyor.

![CircuitVerse devresi](devre.png)

[CircuitVerse proje bağlantısı](https://circuitverse.org/users/495576/projects/sayisal-mantik-devreleri-otopark-yonlendirme-devresi-85081b60-1d61-4eae-969a-50c5be592941)

## 7. Örnek durum

Kapalı otopark için maksimum araç uzunluğunu örnek olarak 4,50 metre, gelen aracın uzunluğunu 5,20 metre kabul edelim. İki otoparkta da yer varsa ve sürücü kapalı alanı tercih ediyorsa girişler 1101 olur. Araç kapalı alana sığmadığı için Y1 = 1, Y2 = 0 çıkar. Yani araç açık otoparka yönlendirilir.

Bu ölçüler sadece örnek amaçlıdır.

## Sonuç

Verilen kuralları önce doğruluk tablosuna aktardık, sonra Boolean denklemlerini yazıp Karnaugh haritalarıyla sadeleştirdik. Son olarak devreyi CircuitVerse üzerinde kurduk. İki lamba aynı anda yanmaz. Uygun yer yoksa ikisi de sönük kalır.
