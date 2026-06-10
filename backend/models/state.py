from typing import TypedDict


class SDLCState(TypedDict, total=False):

    requirement: str

    business_analysis: str

    architecture: str

    development_plan: str

    test_cases: str

    review_report: str

    ba_approved: bool

    architect_approved: bool