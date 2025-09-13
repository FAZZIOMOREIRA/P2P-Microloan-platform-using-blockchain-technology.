// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

interface IERC20 {
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);
    function transfer(address recipient, uint256 amount) external returns (bool);
}

contract MicroloanP2P {

    struct Loan {
        address lender;
        address borrower;
        uint256 principal;
        uint256 interest;
        uint256 dueDate;
        bool isRepaid;
        bool isActive;
        IERC20 token;
    }

    uint256 public loanCounter;
    mapping(uint256 => Loan) public loans;

    event LoanCreated(uint256 loanId, address indexed lender, uint256 principal, uint256 interest, uint256 dueDate);
    event LoanAccepted(uint256 loanId, address indexed borrower);
    event LoanRepaid(uint256 loanId, address indexed borrower);
    event LoanDefaulted(uint256 loanId);

    modifier onlyLender(uint256 loanId) {
        require(msg.sender == loans[loanId].lender, "Not lender");
        _;
    }

    modifier onlyBorrower(uint256 loanId) {
        require(msg.sender == loans[loanId].borrower, "Not borrower");
        _;
    }

    // Lender creates a loan offer
    function createLoanOffer(
        uint256 principal,
        uint256 interest,
        uint256 durationInDays,
        address tokenAddress
    ) external returns (uint256) {
        require(principal > 0, "Invalid amount");

        IERC20 token = IERC20(tokenAddress);
        require(token.transferFrom(msg.sender, address(this), principal), "Token transfer failed");

        loanCounter++;
        loans[loanCounter] = Loan({
            lender: msg.sender,
            borrower: address(0),
            principal: principal,
            interest: interest,
            dueDate: block.timestamp + (durationInDays * 1 days),
            isRepaid: false,
            isActive: true,
            token: token
        });

        emit LoanCreated(loanCounter, msg.sender, principal, interest, block.timestamp + (durationInDays * 1 days));
        return loanCounter;
    }

    // Borrower accepts a loan offer
    function acceptLoan(uint256 loanId) external {
        Loan storage loan = loans[loanId];
        require(loan.isActive, "Loan is not active");
        require(loan.borrower == address(0), "Loan already accepted");

        loan.borrower = msg.sender;
        require(loan.token.transfer(msg.sender, loan.principal), "Transfer to borrower failed");

        emit LoanAccepted(loanId, msg.sender);
    }

    // Borrower repays the loan
    function repayLoan(uint256 loanId) external onlyBorrower(loanId) {
        Loan storage loan = loans[loanId];
        require(loan.isActive, "Loan is not active");
        require(!loan.isRepaid, "Already repaid");

        uint256 totalRepayment = loan.principal + loan.interest;
        require(loan.token.transferFrom(msg.sender, loan.lender, totalRepayment), "Repayment failed");

        loan.isRepaid = true;
        loan.isActive = false;

        emit LoanRepaid(loanId, msg.sender);
    }

    // Lender marks loan as defaulted (after due date)
    function markAsDefaulted(uint256 loanId) external onlyLender(loanId) {
        Loan storage loan = loans[loanId];
        require(!loan.isRepaid, "Loan repaid");
        require(block.timestamp > loan.dueDate, "Loan not due yet");
        require(loan.isActive, "Loan not active");

        loan.isActive = false;

        emit LoanDefaulted(loanId);
    }

    // View function to check loan status
    function getLoan(uint256 loanId) external view returns (Loan memory) {
        return loans[loanId];
    }
}
