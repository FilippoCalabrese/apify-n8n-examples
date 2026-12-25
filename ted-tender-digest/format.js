// Builds one email from all tenders returned by the actor
const tenders = $input.all().map(i => i.json).filter(t => t && t.id);
if (tenders.length === 0) return [];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const money = v => v && v.amount ? `${Math.round(v.amount).toLocaleString('en-US')} ${v.currency || ''}`.trim() : 'not disclosed';
tenders.sort((a, b) => String(a.deadline || '9999').localeCompare(String(b.deadline || '9999')));
const rows = tenders.map(t => `<tr>
<td><a href="${esc(t.links?.html)}">${esc(t.title)}</a><br><small>${esc(t.buyer?.name)}, ${esc(t.buyer?.city)} (${esc(t.buyer?.country)})</small></td>
<td>${esc(t.cpv?.main)}</td><td>${esc(money(t.value))}</td><td>${esc(t.deadline || 'n/a')}</td></tr>`).join('\n');
const html = `<p>${tenders.length} new EU tenders match your search.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Tender and buyer</th><th>CPV</th><th>Estimated value</th><th>Deadline</th></tr>
${rows}
</table>
<p><small>Source: TED (Tenders Electronic Daily), via the TED Tender Monitor actor on Apify.</small></p>`;
return [{ json: { subject: `${tenders.length} new EU tenders (TED)`, html, count: tenders.length } }];
