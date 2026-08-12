#include <iostream>
#include <vector>
using namespace std;

int main() {
    int rowsA, colsA, rowsB, colsB;
    cout << "Enter rows and columns for first matrix: ";
    cin >> rowsA >> colsA;
    cout << "Enter rows and columns for second matrix: ";
    cin >> rowsB >> colsB;

    if (colsA != rowsB) {
        cerr << "Incompatible matrix dimensions\n";
        return 1;
    }

    vector<vector<long long>> a(rowsA, vector<long long>(colsA));
    vector<vector<long long>> b(rowsB, vector<long long>(colsB));
    vector<vector<long long>> result(rowsA, vector<long long>(colsB));

    cout << "Enter first matrix: ";
    for (auto &row : a) for (auto &value : row) cin >> value;
    cout << "Enter second matrix: ";
    for (auto &row : b) for (auto &value : row) cin >> value;

    for (int i = 0; i < rowsA; ++i)
        for (int k = 0; k < colsA; ++k)
            for (int j = 0; j < colsB; ++j)
                result[i][j] += a[i][k] * b[k][j];

    cout << "Output Matrix:\n";
    for (const auto &row : result) {
        for (long long value : row) cout << value << ' ';
        cout << '\n';
    }
}
