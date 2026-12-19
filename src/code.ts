/** Raw source of the `Vec::at` example shown in the official README. */
export const vecAtSource = `#[total]
pub fn at(&self, index: usize) -> &T
    requires { index < length self.now }
    ensures { specs.IsAt self.now index result.now }
{
    unsafe { &*self.buffer.as_ptr().add(index) }
}`;

export interface CodeLine {
  html: string;
  /** Contracts (`requires` / `ensures`) get a soft highlight band. */
  contract?: boolean;
}

/** Hand-tokenised lines of the example (kept in sync with `vecAtSource`). */
export const vecAtLines: CodeLine[] = [
  {
    html: `<span class="t-attr">#[total]</span>`,
  },
  {
    html: `<span class="t-kw">pub fn</span> <span class="t-fn">at</span>(<span class="t-self">&amp;self</span>, index: <span class="t-type">usize</span>) -&gt; <span class="t-self">&amp;</span><span class="t-type">T</span>`,
  },
  {
    html: `    <span class="t-contract">requires</span> { index &lt; length self.now }`,
    contract: true,
  },
  {
    html: `    <span class="t-contract">ensures</span> { specs.IsAt self.now index result.now }`,
    contract: true,
  },
  {
    html: `{`,
  },
  {
    html: `    <span class="t-kw">unsafe</span> { &amp;*self.buffer.as_ptr().add(index) }`,
  },
  {
    html: `}`,
  },
];
