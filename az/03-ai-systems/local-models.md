**Azərbaycanca** · [English](../../en/03-ai-systems/local-models.md) · [Русский](../../ru/03-ai-systems/local-models.md)

# Lokal modellər (Local models)

> Modeli internet və ödəniş olmadan öz kompüterinizdə işlətmək.

## Sadə izah

Evdə qəhvə maşını: kafe qədər çeşid yoxdur, amma hər fincan pulsuzdur və nə içdiyinizi heç kim bilmir.

## Necə işləyir

1. Ollama və ya LM Studio modeli yükləyir və yerli API açır.
2. Lazımi yaddaş modelin ölçüsündən asılıdır: 8 GB kiçik, 16 GB orta (20B), 64 GB+ böyük model üçün.
3. Kvantlaşdırılmış fayllar (GGUF) az yaddaş tutur, keyfiyyət bir az azalır.
4. Güclü bulud modellərindən zəifdir, amma məxfi və pulsuzdur.

### Kod nümunəsi

```bash
# https://ollama.com : download, then
ollama run gpt-oss:20b            # needs about 16 GB of memory
ollama ls                         # what is on the disk
curl http://localhost:11434/api/chat -d '{"model":"gpt-oss:20b","messages":[{"role":"user","content":"Salam"}],"stream":false}'
```

## Real ssenari

Klinika xəstə qeydlərini xülasə etmək istəyir, məlumat isə binadan çıxa bilməz. 24 GB yaddaşlı bir kompüterdə yerli model gündə 300 qeydi emal edir. Çətin hallar həkimə işarələnir. Aylıq API xərci sıfırdır.

## Nə vaxt lazımdır

- **Lazımdır:** məxfi məlumat, oflayn iş, öyrənmə və təcrübə
- **Hələ lazım deyil:** çətin kod və uzun agent işi: bulud modeli.

## AI burada nəyi səhv edir

- Kompüterə sığmayan modeli məsləhət görür, sistem donur.
- Yerli modeldən ən güclü bulud modelinin nəticəsini gözləyir.
- Ollama portunu internetə açıq qoyur.

## Yoxlama siyahısı

- [ ] Model yaddaşa sığır və sürəti ölçülüb
- [ ] Port yalnız `localhost`-a açıqdır
- [ ] Öz işlərinizdə sınanıb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Local models" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check my computer's memory and GPU, my tasks and which data must not leave the machine
2. PLAN (wait for my approval): suggest two or three open models that fit, with size, licence and expected speed, and say which tasks should stay on a cloud model
3. TEST: run 15 of my real tasks on the local and cloud model and compare quality and seconds

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Ollama Course – Build AI Apps Locally](https://www.youtube.com/watch?v=GWB9ApTPTv4) — freeCodeCamp.org, 2:57:24 (EN)

**Əlaqəli mövzular:** [Modelin serverdə işlədilməsi](inference-serving.md) · [Model seçimi və yönləndirmə](model-routing.md) · [Fine-tuning](fine-tuning.md)

---

← [Modelin serverdə işlədilməsi](inference-serving.md) · [AI sistemləri](README.md) · [AI-ın izlənməsi](llm-observability.md) →
