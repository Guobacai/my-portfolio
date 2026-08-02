Extract the following information from Rocket Label Q1 2026 Financial Report. The url is https://investors.rocketlabcorp.com/news-releases/news-release-details/rocket-lab-announces-first-quarter-2026-financial-results

The result is saved as json file under `/pages/interests/rocket-lab-fin-data.json`.

The information should be categorized as two parts.
The first part the past quaterly result.
The second part is the guidance of next quater.

For example.

```
{
  past: {
    2026: {
      q1: {
        ....
      }
    },
    2025: {
      q1: {
      },
      q2: {
      },
      q3: {
      },
      q4: {
      },
    }
  }
  next: {
    revenue: 1.2B,
    adjustedEBITA: 12M,
    gaap: {
      grossMargin: 32%,
      operatingExpense: 12%
    }
  }
}
```

The current quater should be added to the past.

Extract these information:

For past:

1. Quaterly Revenue
2. backlog, how much can backlog be finished in the next 12 monthes
3. Gaap Gross Margin
4. Cash Flow

For next quater guidance

1. Revenue
2. Gaap gross margin
3. Gaap operating expense
4. adjusted EBITA gain or loss.
