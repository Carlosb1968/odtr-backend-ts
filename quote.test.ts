import { estimateQuote } from "../../src/services/quoteService";
describe("estimateQuote", () => {
  it("calculates positive price", () => {
    const { priceCents } = estimateQuote({ volumeYards: 3, distanceMiles: 5 });
    expect(priceCents).toBeGreaterThan(0);
  });
});
