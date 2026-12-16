"""The comment the GitHub App posts on a pull request."""

import asyncio
from unittest.mock import AsyncMock, patch

from routes.github_webhook import _run_pr_review_and_comment

PR_URL = "https://github.com/o/r/pull/1"
REVIEW_MARKDOWN = "## Summary\nAdds a flag.\n\n## Issues\nNo significant issues found.\n\n## Verdict\n✅ APPROVE"


def _post_for(result: dict) -> AsyncMock:
    post = AsyncMock()
    with (
        patch("agents.pr_review.run_pr_review", return_value=result),
        patch("services.github_app.get_installation_token", AsyncMock(return_value="token")),
        patch("services.github_app.post_comment", post),
    ):
        asyncio.run(_run_pr_review_and_comment("o", "r", 1, PR_URL))
    return post


def test_comment_is_the_review_markdown_not_the_result_dict():
    post = _post_for({"pr_url": PR_URL, "review": REVIEW_MARKDOWN, "reviewed": True})

    body = post.await_args.args[3]
    assert body.startswith("## GitMind PR Review\n\n## Summary\nAdds a flag.")
    assert "{'pr_url'" not in body


def test_no_comment_when_no_review_ran():
    post = _post_for({"pr_url": PR_URL, "review": "## Summary\nfailed", "reviewed": False})

    post.assert_not_awaited()
