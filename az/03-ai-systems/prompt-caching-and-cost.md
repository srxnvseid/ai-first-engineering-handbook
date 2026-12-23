**Azərbaycanca** · [English](../../en/03-ai-systems/prompt-caching-and-cost.md) · [Русский](../../ru/03-ai-systems/prompt-caching-and-cost.md)

# Prompt keşi və AI xərci (Prompt caching and AI cost)

> Təkrarlanan promptu hər dəfə tam qiymətə göndərməmək və AI hesabını idarə etmək.

## Sadə izah

Müəllim hər dərsdə 300 səhifəlik kitabı əvvəldən oxumur. Kitab lövhədə açıqdır, yalnız yeni sual oxunur. Kitabın birinci səhifəsini dəyişsəniz, hamısını yenidən açmaq lazım gəlir.

## Necə işləyir

1. Promptun **başı** sorğular arasında eyni olarsa, təminatçı onu yadda saxlayır.
2. Keşdən oxunan token adi girişdən qat-qat ucuzdur (Claude-da adətən 10 dəfə və daha çox). İlk yazılış bir az bahadır.
3. Bir hərf dəyişsə, ondan sonrakı hər şey keşdən düşür.
4. Digər alətlər: gözləməyən işlər üçün batch (50% ucuz), qısa cavab, kiçik model.

### Kod nümunəsi

```ts
const res = await client.messages.create({
  model: "claude-opus-5-6",
  max_tokens: 16000,
  system: [
    // stable part first: rules, documents, examples. No dates or user names here!
    { type: "text", text: longInstructions, cache_control: { type: "ephemeral" } },
  ],
  messages: [{ role: "user", content: `Today: ${today}\n${question}` }],  // changing part last
});
console.log(res.usage.cache_read_input_tokens, "read from cache,", res.usage.input_tokens, "full price");
```

## Real ssenari

Dəstək botunun 9 000 tokenlik təlimatı var, gündə 4 000 sual gəlir. Təlimatın əvvəlində "İndi saat 14:03" yazılıb və keş heç vaxt işləmir. Tarix aşağı köçürülür. Təlimatın giriş xərci gündə 144 dollardan təxminən 10 dollara enir.

## Nə vaxt lazımdır

- **Lazımdır:** eyni uzun təlimat və ya sənəd təkrar göndərilir
- **Hələ lazım deyil:** qısa, hər dəfə fərqli promptlar.

## AI burada nəyi səhv edir

- Tarixi, istifadəçi adını və ya təsadüfi nömrəni promptun əvvəlinə qoyur.
- Alətlərin sırasını hər sorğuda dəyişir.
- Keşin işlədiyini `usage` sahəsində yoxlamır.

## Yoxlama siyahısı

- [ ] Sabit hissə həmişə birincidir
- [ ] Keşdən oxunan pay ölçülür
- [ ] Bir istifadəçinin və bir işin xərci bilinir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Prompt caching and AI cost" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): take one week of AI calls and split the cost into fresh input, cached input, output and retries per feature
2. PLAN (wait for my approval): order the savings: stable text first for caching, shorter history, smaller model where the eval allows, batch for work nobody waits for, output limits
3. TEST: apply the first one and compare cost per completed task, cache share and quality for the same traffic

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Əlaqəli mövzular:** [Model seçimi və yönləndirmə](model-routing.md) · [Tokenlər və kontekst](tokens-and-context.md) · [Xərcin azaldılması](../01-system-design/10-cost-and-serverless/cost-optimization.md) · [Keşləmə](../01-system-design/01-traffic-and-scalability/caching.md)

---

← [Model seçimi və yönləndirmə](model-routing.md) · [AI sistemləri](README.md) · [Axınla cavab](streaming-ux.md) →
