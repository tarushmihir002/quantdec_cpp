const COURSE_DATA = {
  overview: {
    title: "Track skills",
    tracks: [
      { id: "cppbasics", name: "C++ Basics", duration: "1 month", color: "completed" },
      { id: "csfundamentals", name: "CS for Quants", duration: "1-2 months", color: "default" },
      { id: "cpp", name: "Low Latency C++", duration: "1-2 months", color: "default" },
      { id: "python", name: "Python for Research", duration: "1-2 months", color: "default" }
    ],
    connections: [
      { from: "cppbasics", to: "csfundamentals" },
      { from: "csfundamentals", to: "cpp" },
      { from: "cppbasics", to: "python" }
    ]
  },

  cppbasics: {
    title: "C++ Basics roadmap",
    totalTopics: 33,
    modules: [
      {
        id: "syntax",
        name: "Syntax &\nFundamentals",
        topics: [
          {
            name: "The C++ Compiler",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>C++ is a compiled language — your source code must be transformed into machine code before it can run. Understanding the compilation pipeline is essential for quant/HFT engineers who need to control build flags, debug linker errors, and optimize binary performance.</p>
<p>The toolchain consists of four stages: preprocessing (macro expansion, #include), compilation (source to object files), assembly (human-readable assembly to machine code), and linking (combining object files and libraries into an executable).</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>g++</strong> and <strong>clang++</strong> are the two dominant compilers on Linux; both support aggressive optimization flags like <code>-O3</code> and <code>-march=native</code></li>
<li>The <strong>preprocessor</strong> handles <code>#include</code>, <code>#define</code>, and conditional compilation (<code>#ifdef</code>)</li>
<li>The <strong>compiler</strong> translates each .cpp file into a .o object file independently</li>
<li>The <strong>linker</strong> resolves symbols across translation units and links against libraries (<code>-l</code> flags)</li>
<li>Common flags: <code>-std=c++20</code>, <code>-Wall -Wextra</code>, <code>-g</code> (debug symbols), <code>-O2</code> (optimization)</li>
</ul>
<h4>Code Example</h4>
<pre><code>// Compile a single file with warnings and optimization
// g++ -std=c++20 -Wall -O2 -o trader main.cpp

// Multi-file build
// g++ -std=c++20 -O2 -o engine order_book.cpp matching_engine.cpp main.cpp

// Separate compile and link (useful in large HFT codebases)
// g++ -std=c++20 -O2 -c order_book.cpp    // produces order_book.o
// g++ -std=c++20 -O2 -c matching_engine.cpp
// g++ -std=c++20 -O2 -o engine order_book.o matching_engine.o</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/preprocessor" target="_blank">cppreference — Preprocessor</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-compiling-and-linking/" target="_blank">LearnCpp — Compiling and Linking</a>
<a href="https://isocpp.org/wiki/faq/multiple-inheritance#mi-virtual-inheritance" target="_blank">isocpp.org — FAQ</a>
</div>`
          },
          {
            name: "Types and Initialization",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>C++ provides a rich set of fundamental types that map directly to hardware representations. In quantitative finance, choosing the right type affects precision (e.g., price representation), memory layout, and cache efficiency.</p>
<p>Modern C++ emphasizes uniform initialization with braces <code>{}</code> and the <code>auto</code> keyword for type deduction, reducing verbosity while catching narrowing conversions at compile time.</p>
<h4>Key Concepts</h4>
<ul>
<li>Integral types: <code>int</code>, <code>long</code>, <code>int64_t</code> (from &lt;cstdint&gt;) — use fixed-width types in trading systems</li>
<li>Floating point: <code>float</code>, <code>double</code>, <code>long double</code> — beware precision issues in P&amp;L calculations</li>
<li><code>auto</code> deduces type from initializer; use when the type is obvious or verbose</li>
<li>Uniform initialization <code>Type var{value}</code> prevents narrowing (e.g., <code>int x{3.14}</code> is a compile error)</li>
<li><code>nullptr</code> is the type-safe null pointer; never use <code>NULL</code> or <code>0</code></li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;cstdint&gt;
#include &lt;string&gt;

struct Quote {
    int64_t timestamp_ns;  // nanosecond precision for HFT
    double  bid_price;
    double  ask_price;
    int32_t bid_size;
    int32_t ask_size;
};

int main() {
    auto price = 150.25;           // deduced as double
    int64_t qty{1000};             // uniform init, no narrowing
    std::string symbol{"AAPL"};  // direct initialization

    Quote q{1625097600000000000LL, 150.25, 150.26, 500, 300};
    return 0;
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/types" target="_blank">cppreference — Fundamental Types</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-initialization/" target="_blank">LearnCpp — Initialization</a>
<a href="https://en.cppreference.com/w/cpp/language/auto" target="_blank">cppreference — auto</a>
</div>`
          },
          {
            name: "Expressions and Casting",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Expressions combine operators and operands to compute values. Operator precedence determines evaluation order — critical when writing pricing formulas or bitmask operations on market data flags.</p>
<p>C++ provides four named casts that are safer than C-style casts. In production trading code, prefer <code>static_cast</code> for well-defined conversions and avoid <code>reinterpret_cast</code> unless doing low-level binary protocol work.</p>
<h4>Key Concepts</h4>
<ul>
<li>Precedence: arithmetic &gt; comparison &gt; logical; use parentheses to clarify intent</li>
<li><code>static_cast</code> — safe, compile-time checked conversions (e.g., <code>double</code> to <code>int</code>)</li>
<li><code>const_cast</code> — adds/removes const (rare; used in legacy APIs)</li>
<li><code>reinterpret_cast</code> — reinterprets bit pattern (used in binary protocol parsing)</li>
<li><code>dynamic_cast</code> — runtime-checked downcasts for polymorphic types</li>
<li>Avoid C-style <code>(int)x</code> casts — they cast away const and are hard to search</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;cstdint&gt;

// Pricing expression with explicit precedence
double mid_price = (bid + ask) / 2.0;

// static_cast for safe narrowing in order sizing
int32_t lots = static_cast&lt;int32_t&gt;(raw_quantity / lot_size);

// reinterpret_cast: parsing a binary market data header
struct MsgHeader { uint16_t msg_type; uint32_t seq_num; };

void parse(const char* buffer) {
    auto* hdr = reinterpret_cast&lt;const MsgHeader*&gt;(buffer);
    uint16_t type = hdr-&gt;msg_type;
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/expressions" target="_blank">cppreference — Expressions</a>
<a href="https://en.cppreference.com/w/cpp/language/static_cast" target="_blank">cppreference — static_cast</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-type-conversion-and-static_cast/" target="_blank">LearnCpp — Type Conversion</a>
</div>`
          },
          {
            name: "Enums and Strong Enums",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Enumerations define named constants for discrete values — ideal for order sides, message types, and strategy states in trading systems. Traditional <code>enum</code> implicitly converts to <code>int</code>, which can cause subtle bugs.</p>
<p><code>enum class</code> (scoped enums) fixes this by requiring explicit casts and scoping names under the enum's namespace, making code safer and more readable.</p>
<h4>Key Concepts</h4>
<ul>
<li>Plain <code>enum</code> pollutes the surrounding scope and converts to integer implicitly</li>
<li><code>enum class Side { Buy, Sell };</code> requires <code>Side::Buy</code> — no implicit int conversion</li>
<li>Specify underlying type: <code>enum class MsgType : uint8_t { ... }</code> for compact wire formats</li>
<li>Use <code>enum class</code> by default in all new code</li>
<li><code>static_cast</code> needed to convert scoped enum to integer</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;cstdint&gt;

enum class Side : uint8_t { Buy = 0, Sell = 1 };
enum class OrderType : uint8_t { Market, Limit, Stop };

struct Order {
    Side      side;
    OrderType type;
    double    price;
    int32_t   qty;
};

void send_order(const Order&amp; o) {
    uint8_t side_val = static_cast&lt;uint8_t&gt;(o.side);
    // serialize side_val into binary wire format
}

int main() {
    Order o{Side::Buy, OrderType::Limit, 150.25, 100};
    send_order(o);
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/enum" target="_blank">cppreference — enum</a>
<a href="https://www.learncpp.com/cpp-tutorial/unscoped-and-scoped-enumerations/" target="_blank">LearnCpp — Scoped Enums</a>
<a href="https://isocpp.org/wiki/faq/cpp11-language#enum-types" target="_blank">isocpp.org — enum types</a>
</div>`
          },
          {
            name: "Storage and Attributes",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Storage duration determines how long a variable lives and where it resides in memory. Linkage controls whether a symbol is visible across translation units. These concepts are crucial when designing global config, per-thread state, or shared market data caches in HFT systems.</p>
<p>C++11 attributes like <code>[[nodiscard]]</code> and <code>[[maybe_unused]]</code> let the compiler enforce API contracts — e.g., ensuring error codes from order submissions are never ignored.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Automatic</strong> — local variables on the stack; destroyed at scope exit</li>
<li><strong>Static</strong> — persists for program lifetime; initialized once (lazy init for config)</li>
<li><strong>Thread-local</strong> — one instance per thread; ideal for per-thread order ID counters</li>
<li><code>extern</code> declares a symbol defined elsewhere; used in header/implementation splits</li>
<li><code>[[nodiscard]]</code> warns if return value is discarded (critical for error handling)</li>
<li><code>[[likely]]</code> / <code>[[unlikely]]</code> hint branch prediction in hot paths</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;thread&gt;
#include &lt;atomic&gt;

// External config defined in another translation unit
extern const int MAX_ORDERS_PER_SECOND;

// Thread-local order ID — no contention between threads
thread_local uint64_t next_order_id = 0;

[[nodiscard]] bool submit_order(double price, int qty) {
    if (qty &lt;= 0) return false;
    uint64_t id = ++next_order_id;
    // send order with id...
    return true;
}

// Static local: initialized once, persists across calls
int&amp; order_counter() {
    static int count = 0;
    return count;
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/storage_duration" target="_blank">cppreference — Storage Duration</a>
<a href="https://en.cppreference.com/w/cpp/language/attributes" target="_blank">cppreference — Attributes</a>
<a href="https://www.learncpp.com/cpp-tutorial/identifier-linkage-and-variable-duration/" target="_blank">LearnCpp — Linkage</a>
</div>`
          }
        ]
      },
      {
        id: "pointers",
        name: "Pointers",
        topics: [
          {
            name: "Pointers and Free Store",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Pointers store memory addresses, enabling direct manipulation of data on the heap (free store). In HFT, pointers are used for order book nodes, lock-free data structures, and memory-mapped I/O buffers.</p>
<p><code>new</code> allocates on the heap; <code>delete</code> frees it. Always pair them, and prefer smart pointers in modern code. Use <code>nullptr</code> to represent "no object" safely.</p>
<h4>Key Concepts</h4>
<ul>
<li>A pointer holds an address: <code>int* p = &amp;x;</code> — <code>p</code> points to <code>x</code></li>
<li>Dereference with <code>*p</code> to access the value at that address</li>
<li><code>new Type</code> returns a pointer to heap-allocated memory; <code>delete p</code> frees it</li>
<li><code>new Type[n]</code> / <code>delete[] p</code> for arrays — mismatched delete is undefined behavior</li>
<li><code>nullptr</code> is type-safe; checking <code>if (p == nullptr)</code> before dereferencing</li>
<li>Heap allocation has latency cost — avoid in hot paths; use object pools instead</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;iostream&gt;

struct Order {
    double price;
    int    qty;
};

int main() {
    // Stack allocation — preferred for hot-path objects
    Order stack_order{150.25, 100};

    // Heap allocation — use when lifetime exceeds scope
    Order* heap_order = new Order{150.30, 200};
    std::cout &lt;&lt; heap_order-&gt;price &lt;&lt; '\\n';

    delete heap_order;   // must free heap memory
    heap_order = nullptr; // avoid dangling pointer

    return 0;
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/pointer" target="_blank">cppreference — Pointers</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-dynamic-memory-allocation/" target="_blank">LearnCpp — Dynamic Memory</a>
<a href="https://en.cppreference.com/w/cpp/language/nullptr" target="_blank">cppreference — nullptr</a>
</div>`
          },
          {
            name: "Pointers & Free Store II",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Arrays and pointers are closely related in C++ — an array name decays to a pointer to its first element. Pointer arithmetic lets you iterate through contiguous memory, which is how order books and tick buffers are traversed efficiently.</p>
<p>Understanding this relationship is essential for cache-friendly data layout and for interfacing with C APIs and binary market data feeds.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>arr[i]</code> is equivalent to <code>*(arr + i)</code> — pointer arithmetic scales by element size</li>
<li>Array decay: <code>int arr[5]</code> passed to a function becomes <code>int*</code></li>
<li>Pointer subtraction gives the number of elements between two pointers</li>
<li>Contiguous arrays enable SIMD vectorization and cache prefetching</li>
<li>Never return a pointer to a local stack variable — it becomes dangling</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;cstddef&gt;

// Iterate over a tick buffer using pointer arithmetic
void process_ticks(const double* begin, const double* end) {
    for (const double* p = begin; p != end; ++p) {
        double tick = *p;
        // process tick...
    }
}

int main() {
    double prices[] = {150.10, 150.15, 150.20, 150.25, 150.30};

    double* start = prices;           // decays to pointer to first element
    double* finish = prices + 5;      // one-past-the-end pointer

    process_ticks(start, finish);

    // Pointer difference: number of elements
    std::ptrdiff_t count = finish - start;  // 5

    return 0;
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/operator_arithmetic" target="_blank">cppreference — Pointer Arithmetic</a>
<a href="https://www.learncpp.com/cpp-tutorial/arrays-and-pointers/" target="_blank">LearnCpp — Arrays and Pointers</a>
<a href="https://en.cppreference.com/w/cpp/language/array" target="_blank">cppreference — Arrays</a>
</div>`
          },
          {
            name: "Array Copying with Pointers",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Copying arrays is a fundamental operation when duplicating order buffers, snapshotting market data, or preparing payloads for network transmission. C++ provides both manual pointer-based copying and the standard <code>memcpy</code> function for raw byte-level copies.</p>
<p>In latency-sensitive code, prefer <code>memcpy</code> or <code>std::copy</code> over element-by-element loops — compilers optimize these into efficient memory moves.</p>
<h4>Key Concepts</h4>
<ul>
<li>Arrays are not assignable in C++; you must copy element-by-element or use <code>memcpy</code></li>
<li><code>memcpy(dest, src, nbytes)</code> copies raw bytes — fastest for trivially copyable types</li>
<li><code>std::copy(begin, end, dest)</code> is the type-safe STL alternative</li>
<li>Ensure destination has enough space; buffer overflows are catastrophic in production</li>
<li>For non-trivial types (e.g., <code>std::string</code>), use assignment or copy constructors, not <code>memcpy</code></li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;cstring&gt;
#include &lt;algorithm&gt;

struct Tick { double price; int volume; };

void copy_ticks(const Tick* src, Tick* dest, size_t n) {
    // Manual pointer copy
    for (size_t i = 0; i &lt; n; ++i) {
        dest[i] = src[i];
    }
}

void fast_copy_ticks(const Tick* src, Tick* dest, size_t n) {
    // memcpy for trivially copyable types — compiler may vectorize
    std::memcpy(dest, src, n * sizeof(Tick));
}

int main() {
    Tick src[3] = {{150.1, 100}, {150.2, 200}, {150.3, 150}};
    Tick dest[3];
    fast_copy_ticks(src, dest, 3);
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/string/byte/memcpy" target="_blank">cppreference — memcpy</a>
<a href="https://en.cppreference.com/w/cpp/algorithm/copy" target="_blank">cppreference — std::copy</a>
<a href="https://www.learncpp.com/cpp-tutorial/arrays-part-2/" target="_blank">LearnCpp — Array Operations</a>
</div>`
          },
          {
            name: "Array Reversal with Pointers",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>In-place array reversal swaps elements from both ends moving inward — a classic two-pointer technique. While not common in trading logic directly, mastering two-pointer patterns builds intuition for in-place algorithms used in order book maintenance and buffer compaction.</p>
<p>This technique runs in O(n) time and O(1) extra space, making it ideal when memory allocation must be avoided.</p>
<h4>Key Concepts</h4>
<ul>
<li>Use two pointers: <code>left</code> at start, <code>right</code> at end</li>
<li>Swap <code>*left</code> and <code>*right</code>, then move pointers toward center</li>
<li>Stop when <code>left &gt;= right</code></li>
<li>Swapping via <code>std::swap</code> or manual temp variable</li>
<li>In-place algorithms avoid heap allocation — critical for deterministic latency</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;algorithm&gt;
#include &lt;vector&gt;

// Reverse a range using two pointers
template&lt;typename T&gt;
void reverse_ptr(T* begin, T* end) {
    while (begin &lt; end) {
        std::swap(*begin, *--end);
        ++begin;
    }
}

int main() {
    int order_ids[] = {101, 102, 103, 104, 105};
    reverse_ptr(order_ids, order_ids + 5);
    // order_ids is now {105, 104, 103, 102, 101}

    // Same pattern on a vector
    std::vector&lt;double&gt; prices = {150.1, 150.2, 150.3};
    reverse_ptr(prices.data(), prices.data() + prices.size());
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/algorithm/reverse" target="_blank">cppreference — std::reverse</a>
<a href="https://www.learncpp.com/cpp-tutorial/arrays-part-2/" target="_blank">LearnCpp — Array Algorithms</a>
<a href="https://en.cppreference.com/w/cpp/algorithm/swap" target="_blank">cppreference — std::swap</a>
</div>`
          },
          {
            name: "Const and Pointers",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Const correctness is a cornerstone of robust C++ design. It prevents accidental modification of data and documents intent. In trading systems, const references prevent accidental mutation of market data snapshots passed between components.</p>
<p>The interaction of <code>const</code> with pointers has two dimensions: whether the pointer itself can be reassigned, and whether the pointed-to data can be modified.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>const int* p</code> — pointer to const int (can't modify value, can reassign pointer)</li>
<li><code>int* const p</code> — const pointer to int (can modify value, can't reassign pointer)</li>
<li><code>const int* const p</code> — neither can change</li>
<li>Read right-to-left: <code>int const*</code> same as <code>const int*</code></li>
<li>Pass large objects by <code>const T&amp;</code> to avoid copies without allowing mutation</li>
<li><code>const</code> member functions promise not to modify object state</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;vector&gt;
#include &lt;string&gt;

class OrderBook {
    std::vector&lt;double&gt; bids_;
public:
    // const member function — read-only access to order book
    double best_bid() const {
        return bids_.empty() ? 0.0 : bids_.front();
    }

    void add_bid(double price) { bids_.push_back(price); }
};

// Accept read-only market data — no copy, no mutation
void print_quotes(const std::vector&lt;double&gt;&amp; quotes) {
    for (const double&amp; q : quotes) {  // const reference in range-for
        // read q only
    }
}

int main() {
    const OrderBook book;       // const object — only const methods callable
    double bid = book.best_bid();
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/const" target="_blank">cppreference — const</a>
<a href="https://www.learncpp.com/cpp-tutorial/const-pointers-and-references-to-const/" target="_blank">LearnCpp — Const Pointers</a>
<a href="https://isocpp.org/wiki/faq/const-correctness" target="_blank">isocpp.org — Const Correctness</a>
</div>`
          },
          {
            name: "Function Pointers, Functors, and Lambdas",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Function pointers, functors (objects with <code>operator()</code>), and lambdas enable passing behavior as data — the foundation of callback-driven architectures in trading systems. Use them for custom order matching predicates, event handlers, and strategy signal filters.</p>
<p><code>std::function</code> provides a type-erased wrapper that can hold any callable, at the cost of a small allocation. Lambdas are the most concise and commonly used approach in modern C++.</p>
<h4>Key Concepts</h4>
<ul>
<li>Function pointer syntax: <code>ReturnType (*name)(Params)</code> — e.g., <code>bool (*cmp)(int, int)</code></li>
<li>Functors: structs/classes with <code>operator()</code> — can hold state (e.g., threshold values)</li>
<li>Lambdas: <code>[capture](params) { body }</code> — capture locals by value <code>=</code> or reference <code>&amp;</code></li>
<li><code>std::function&lt;void(int)&gt;</code> — flexible but allocates; avoid in hot paths</li>
<li>For performance-critical code, prefer function pointers or templated functors over <code>std::function</code></li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;functional&gt;
#include &lt;vector&gt;
#include &lt;algorithm&gt;

// Functor: configurable price filter
struct PriceFilter {
    double min_price;
    bool operator()(double price) const { return price &gt;= min_price; }
};

int main() {
    std::vector&lt;double&gt; prices = {149.5, 150.0, 150.5, 151.0};

    // Lambda — capture min threshold
    double threshold = 150.0;
    auto above = [threshold](double p) { return p &gt;= threshold; };

    auto it = std::find_if(prices.begin(), prices.end(), above);

    // std::function for storing callbacks (e.g., event handlers)
    std::function&lt;void(double)&gt; on_tick = [](double px) {
        // handle tick...
    };
    on_tick(150.25);
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/utility/functional/function" target="_blank">cppreference — std::function</a>
<a href="https://en.cppreference.com/w/cpp/language/lambda" target="_blank">cppreference — Lambdas</a>
<a href="https://www.learncpp.com/cpp-tutorial/function-pointers/" target="_blank">LearnCpp — Function Pointers</a>
</div>`
          }
        ]
      },
      {
        id: "templates",
        name: "Templates",
        topics: [
          {
            name: "Type Deduction",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Type deduction lets the compiler infer types automatically, reducing boilerplate while maintaining type safety. <code>auto</code>, <code>decltype</code>, and template argument deduction are used extensively in modern C++ and generic quant libraries.</p>
<p>In HFT codebases, deduction simplifies iterator usage and generic utility functions while keeping code readable and avoiding verbose type declarations.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>auto</code> deduces from the initializer: <code>auto x = 3.14;</code> → <code>double</code></li>
<li><code>auto&amp;</code> preserves references; <code>auto</code> alone strips references and top-level const</li>
<li><code>decltype(expr)</code> yields the exact type of an expression without evaluating it</li>
<li>Template argument deduction: compiler infers <code>T</code> from function call arguments</li>
<li><code>auto</code> return type (C++14) lets the compiler deduce return types</li>
<li>Use <code>auto</code> when the type is obvious; avoid it when clarity suffers</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;vector&gt;
#include &lt;map&gt;
#include &lt;string&gt;

template&lt;typename T&gt;
T add(T a, T b) { return a + b; }  // T deduced from arguments

template&lt;typename Container&gt;
auto last_element(Container&amp; c) -&gt; decltype(c.back()) {
    return c.back();  // decltype preserves exact return type
}

int main() {
    auto price = 150.25;                    // double
    std::map&lt;std::string, double&gt; positions;
    auto it = positions.find("AAPL");       // iterator type deduced

    auto sum = add(1.5, 2.5);              // T = double
    auto result = add(10, 20);             // T = int
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/auto" target="_blank">cppreference — auto</a>
<a href="https://en.cppreference.com/w/cpp/language/decltype" target="_blank">cppreference — decltype</a>
<a href="https://www.learncpp.com/cpp-tutorial/type-deduction-for-objects-using-the-auto-keyword/" target="_blank">LearnCpp — Type Deduction</a>
</div>`
          },
          {
            name: "constexpr functions",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p><code>constexpr</code> functions can be evaluated at compile time, enabling zero-cost abstractions for compile-time constants like tick sizes, lot multipliers, and lookup table generation. This eliminates runtime overhead for values known at build time.</p>
<p><code>const</code> only promises not to modify a value; <code>constexpr</code> additionally requires the value to be computable during compilation. In C++20, <code>consteval</code> forces compile-time evaluation.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>constexpr int TICK_SIZE = 100;</code> — compile-time constant</li>
<li><code>constexpr</code> functions can run at compile time or runtime (if args aren't constexpr)</li>
<li>Use <code>constexpr</code> for math that can be precomputed: basis point conversions, hash seeds</li>
<li><code>const</code> variables may still require runtime initialization</li>
<li>C++20 <code>consteval</code> — must be evaluated at compile time (stricter than constexpr)</li>
<li>Compile-time computation reduces hot-path instruction count</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;array&gt;

constexpr double bps_to_decimal(int bps) {
    return bps / 10000.0;
}

constexpr int lot_size(int shares) {
    return (shares / 100) * 100;  // round to nearest lot
}

// Compile-time lookup table for tick increments
constexpr std::array&lt;double, 5&gt; tick_table() {
    return {0.01, 0.05, 0.10, 0.25, 0.50};
}

int main() {
    constexpr double spread = bps_to_decimal(5);  // computed at compile time
    static_assert(lot_size(350) == 300);

    auto table = tick_table();  // no runtime cost for table creation
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/constexpr" target="_blank">cppreference — constexpr</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-function-templates/" target="_blank">LearnCpp — constexpr</a>
<a href="https://en.cppreference.com/w/cpp/language/consteval" target="_blank">cppreference — consteval</a>
</div>`
          },
          {
            name: "Introduction to Templates",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Templates enable writing generic code that works with any type, parameterized at compile time. They are the backbone of the STL and essential for building reusable quant primitives — order books, ring buffers, and pricing engines that work across asset classes.</p>
<p>Templates are instantiated at compile time: the compiler generates a separate version of the code for each type used, enabling zero-overhead abstraction.</p>
<h4>Key Concepts</h4>
<ul>
<li>Function template: <code>template&lt;typename T&gt; T max(T a, T b)</code></li>
<li>Class template: <code>template&lt;typename T&gt; class Stack { ... };</code></li>
<li>Instantiation: <code>Stack&lt;int&gt; s;</code> generates <code>Stack&lt;int&gt;</code> code</li>
<li>Template parameters can be types, non-type values (e.g., <code>int N</code>), or templates</li>
<li>Definitions usually go in headers — templates must be visible at the point of instantiation</li>
<li>Enables generic algorithms without virtual function overhead</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;vector&gt;
#include &lt;cstddef&gt;

// Generic ring buffer for any trivially copyable type
template&lt;typename T, std::size_t N&gt;
class RingBuffer {
    T data_[N];
    std::size_t head_ = 0, tail_ = 0, count_ = 0;
public:
    void push(const T&amp; val) {
        data_[tail_] = val;
        tail_ = (tail_ + 1) % N;
        ++count_;
    }
    T pop() {
        T val = data_[head_];
        head_ = (head_ + 1) % N;
        --count_;
        return val;
    }
    std::size_t size() const { return count_; }
};

int main() {
    RingBuffer&lt;double, 1024&gt; tick_buffer;  // holds 1024 ticks
    tick_buffer.push(150.25);
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/templates" target="_blank">cppreference — Templates</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-function-templates/" target="_blank">LearnCpp — Function Templates</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-class-templates/" target="_blank">LearnCpp — Class Templates</a>
</div>`
          },
          {
            name: "Template Specialization",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Template specialization lets you provide custom implementations for specific types or type combinations. This is how the STL optimizes <code>vector&lt;bool&gt;</code> as a bitset, and how you can write type-specific fast paths in trading infrastructure.</p>
<p>Full specialization replaces the entire template for a specific type; partial specialization applies to a subset of template parameters (class templates only).</p>
<h4>Key Concepts</h4>
<ul>
<li>Full specialization: <code>template&lt;&gt; class Foo&lt;int&gt; { ... };</code></li>
<li>Partial specialization: <code>template&lt;typename T&gt; class Foo&lt;T*&gt; { ... };</code></li>
<li>Function templates cannot be partially specialized (use overloading instead)</li>
<li>Specializations enable optimized paths: e.g., fast serialization for <code>double</code> vs <code>std::string</code></li>
<li>Primary template must be declared before specializations</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;string&gt;
#include &lt;cstdint&gt;
#include &lt;type_traits&gt;

// Primary template
template&lt;typename T&gt;
struct Serializer {
    static void write(const T&amp; val, char* buf) {
        // generic memcpy-based serialization
    }
};

// Full specialization for double — optimized path
template&lt;&gt;
struct Serializer&lt;double&gt; {
    static void write(const double&amp; val, char* buf) {
        *reinterpret_cast&lt;double*&gt;(buf) = val;
    }
};

// Partial specialization for all pointer types
template&lt;typename T&gt;
struct Serializer&lt;T*&gt; {
    static void write(T* const&amp; val, char* buf) {
        Serializer&lt;std::uintptr_t&gt;::write(
            reinterpret_cast&lt;std::uintptr_t&gt;(val), buf);
    }
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/template_specialization" target="_blank">cppreference — Template Specialization</a>
<a href="https://www.learncpp.com/cpp-tutorial/function-template-specialization/" target="_blank">LearnCpp — Specialization</a>
<a href="https://en.cppreference.com/w/cpp/language/partial_specialization" target="_blank">cppreference — Partial Specialization</a>
</div>`
          },
          {
            name: "Lambdas",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Lambdas are anonymous function objects introduced in C++11. They are indispensable in modern C++ for STL algorithms, event callbacks, and inline predicates. In quant code, lambdas cleanly express filtering logic, custom comparators, and scoped callbacks.</p>
<p>Lambdas can capture surrounding variables, have mutable state, and be generic (C++14). Understanding capture semantics is critical to avoid dangling references.</p>
<h4>Key Concepts</h4>
<ul>
<li>Syntax: <code>[capture](params) -&gt; ReturnType { body }</code></li>
<li>Capture by value <code>[=]</code> copies; by reference <code>[&amp;]</code> aliases (watch lifetimes!)</li>
<li>Explicit capture: <code>[threshold, &amp;book]</code> — mix value and reference captures</li>
<li><code>mutable</code> allows modifying value-captured variables inside the lambda</li>
<li>Generic lambda (C++14): <code>auto operator()(auto x)</code> via <code>auto</code> params</li>
<li>Store in <code>auto</code> to preserve type; converting to <code>std::function</code> may allocate</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;vector&gt;
#include &lt;algorithm&gt;

int main() {
    std::vector&lt;double&gt; prices = {149.0, 150.5, 151.0, 148.5};

    double min_px = 149.5;
    double max_px = 151.0;

    // Capture by value and reference
    auto in_range = [min_px, max_px](double p) {
        return p &gt;= min_px &amp;&amp; p &lt;= max_px;
    };

    auto count = std::count_if(prices.begin(), prices.end(), in_range);

    // Generic lambda — works with any comparable type
    auto greater = [](auto a, auto b) { return a &gt; b; };
    std::sort(prices.begin(), prices.end(), greater);

    // Mutable lambda — modify captured copy
    int rejected = 0;
    auto filter = [rejected](double p) mutable {
        if (p &lt; 0) { ++rejected; return false; }
        return true;
    };
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/lambda" target="_blank">cppreference — Lambdas</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-lambdas-anonymous-functions/" target="_blank">LearnCpp — Lambdas</a>
<a href="https://isocpp.org/wiki/faq/lambda-functions" target="_blank">isocpp.org — Lambda FAQ</a>
</div>`
          }
        ]
      },
      {
        id: "stl",
        name: "STL Containers and\nAlgorithms",
        topics: [
          {
            name: "Auxiliary Data Types",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>The STL provides utility types that model common data patterns without requiring custom classes. These are heavily used in quant code for returning multiple values, optional fields in market data, and type-safe unions for message variants.</p>
<p>Understanding these types prevents reinventing the wheel and leads to more expressive, safer APIs in trading systems.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>std::pair&lt;T,U&gt;</code> — two heterogeneous values; common return type for map lookups</li>
<li><code>std::tuple&lt;Ts...&gt;</code> — fixed-size heterogeneous collection; use with <code>std::get&lt;I&gt;</code></li>
<li><code>std::optional&lt;T&gt;</code> — may or may not contain a value; replaces sentinel values like -1</li>
<li><code>std::variant&lt;Ts...&gt;</code> — type-safe union holding one of several types</li>
<li><code>std::nullopt</code> represents an empty optional</li>
<li>Prefer <code>optional</code> over pointers for "maybe absent" semantics</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;optional&gt;
#include &lt;variant&gt;
#include &lt;string&gt;
#include &lt;map&gt;

using PriceLevel = std::pair&lt;double, int&gt;;  // price, quantity

std::optional&lt;double&gt; find_price(
    const std::map&lt;std::string, double&gt;&amp; cache,
    const std::string&amp; symbol)
{
    auto it = cache.find(symbol);
    if (it == cache.end()) return std::nullopt;
    return it-&gt;second;
}

// variant for different order message types
using OrderMsg = std::variant&lt;int, double, std::string&gt;;

int main() {
    PriceLevel bid{150.25, 500};
    auto px = find_price({{"AAPL", 150.25}}, "AAPL");
    if (px) { /* use *px */ }
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/utility/optional" target="_blank">cppreference — std::optional</a>
<a href="https://en.cppreference.com/w/cpp/utility/variant" target="_blank">cppreference — std::variant</a>
<a href="https://en.cppreference.com/w/cpp/utility/pair" target="_blank">cppreference — std::pair</a>
</div>`
          },
          {
            name: "std::array: Fixed-Size Array Containers",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p><code>std::array</code> is a fixed-size array wrapper that provides STL container interface (size, iterators, <code>at()</code>) while storing elements contiguously on the stack. It is ideal for fixed-capacity buffers in HFT where heap allocation is unacceptable.</p>
<p>Unlike C arrays, <code>std::array</code> knows its size, can be passed by value or reference to templates, and works with STL algorithms.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>std::array&lt;T, N&gt;</code> — N elements on the stack, zero overhead over C arrays</li>
<li>Provides <code>.size()</code>, <code>.at(i)</code> with bounds checking, iterators</li>
<li>Can be passed to functions without decaying to pointer (when passed by reference)</li>
<li>Size is part of the type: <code>array&lt;int, 10&gt;</code> and <code>array&lt;int, 20&gt;</code> are different types</li>
<li>Use for fixed-size ring buffers, lookup tables, and SIMD-aligned data</li>
<li>Prefer over C arrays in all new code</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;array&gt;
#include &lt;algorithm&gt;
#include &lt;numeric&gt;

// Fixed-size buffer for last N trade prices
constexpr std::size_t WINDOW = 8;

double vwap(const std::array&lt;double, WINDOW&gt;&amp; prices,
            const std::array&lt;int, WINDOW&gt;&amp; volumes)
{
    double total_value = 0.0;
    int total_volume = 0;
    for (std::size_t i = 0; i &lt; WINDOW; ++i) {
        total_value += prices[i] * volumes[i];
        total_volume += volumes[i];
    }
    return total_volume &gt; 0 ? total_value / total_volume : 0.0;
}

int main() {
    std::array&lt;double, WINDOW&gt; px  = {150.1, 150.2, 150.3, 150.4, 150.5, 150.6, 150.7, 150.8};
    std::array&lt;int, WINDOW&gt;    vol = {100, 200, 150, 300, 250, 100, 400, 200};
    double result = vwap(px, vol);
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/container/array" target="_blank">cppreference — std::array</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-stdarray/" target="_blank">LearnCpp — std::array</a>
<a href="https://en.cppreference.com/w/cpp/container/array/at" target="_blank">cppreference — std::array::at</a>
</div>`
          },
          {
            name: "std::vector",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p><code>std::vector</code> is the workhorse dynamic array of C++. It provides amortized O(1) push_back, contiguous memory layout for cache efficiency, and full STL algorithm support. Vectors back most sequential data in quant systems: price history, position lists, and event queues.</p>
<p>Understanding capacity vs size is key to avoiding reallocations in latency-sensitive code — use <code>reserve()</code> when the final size is known.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>size()</code> — number of elements; <code>capacity()</code> — allocated slots without reallocation</li>
<li><code>reserve(n)</code> preallocates; avoids repeated reallocations during <code>push_back</code></li>
<li><code>emplace_back(args...)</code> constructs in-place; avoids copy for complex types</li>
<li>Contiguous memory: <code>&amp;vec[0]</code> or <code>vec.data()</code> for C API interop</li>
<li>Reallocation invalidates all iterators and references</li>
<li><code>shrink_to_fit()</code> releases excess capacity (non-binding request)</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;vector&gt;
#include &lt;algorithm&gt;

struct Trade { double price; int volume; };

int main() {
    std::vector&lt;Trade&gt; trades;
    trades.reserve(10'000);  // preallocate — no realloc during ingestion

    trades.emplace_back(150.25, 100);  // in-place construction
    trades.push_back({150.30, 200});

    // Sort by price for order book reconstruction
    std::sort(trades.begin(), trades.end(),
        [](const Trade&amp; a, const Trade&amp; b) { return a.price &lt; b.price; });

    // Access contiguous buffer for SIMD or network send
    const Trade* data = trades.data();
    std::size_t n = trades.size();
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/container/vector" target="_blank">cppreference — std::vector</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-stdvector/" target="_blank">LearnCpp — std::vector</a>
<a href="https://en.cppreference.com/w/cpp/container/vector/reserve" target="_blank">cppreference — reserve</a>
</div>`
          },
          {
            name: "std::list",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p><code>std::list</code> is a doubly-linked list offering O(1) insertion and deletion at any position, at the cost of non-contiguous memory and no random access. It was historically used for order books but is largely superseded by vectors and custom intrusive lists in modern HFT.</p>
<p>Know when <em>not</em> to use it: cache misses from scattered nodes make it slow for iteration-heavy workloads.</p>
<h4>Key Concepts</h4>
<ul>
<li>Doubly-linked: each node has prev/next pointers; O(1) insert/erase anywhere</li>
<li>No random access — traversing to index N is O(n)</li>
<li><code>splice()</code> moves elements between lists in O(1) without allocation</li>
<li>Iterators are not invalidated by insert/erase elsewhere</li>
<li>Poor cache locality — each node is a separate heap allocation</li>
<li>Prefer <code>std::vector</code> or intrusive lists for performance-critical order management</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;list&gt;
#include &lt;string&gt;

struct Order {
    int id;
    double price;
    int qty;
};

int main() {
    std::list&lt;Order&gt; buy_orders;

    buy_orders.push_back({1, 150.25, 100});
    buy_orders.push_front({2, 150.30, 200});  // O(1) at front

    // Insert in sorted position — O(n) search but O(1) insert
    auto it = buy_orders.begin();
    while (it != buy_orders.end() &amp;&amp; it-&gt;price &gt; 150.27) ++it;
    buy_orders.insert(it, {3, 150.27, 150});

    // splice: move order between lists without copying
    std::list&lt;Order&gt; cancelled;
    cancelled.splice(cancelled.begin(), buy_orders, buy_orders.begin());
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/container/list" target="_blank">cppreference — std::list</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-stdlist/" target="_blank">LearnCpp — std::list</a>
<a href="https://en.cppreference.com/w/cpp/container/list/splice" target="_blank">cppreference — splice</a>
</div>`
          },
          {
            name: "Hashing Containers",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Unordered associative containers (<code>unordered_map</code>, <code>unordered_set</code>) provide average O(1) lookup using hash tables. They are the go-to choice for symbol lookup tables, order ID maps, and position caches in trading systems where ordering is not needed.</p>
<p>Performance depends on the hash function quality and load factor. Custom hash functions can be provided for user-defined types like instrument identifiers.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>unordered_map&lt;Key, T&gt;</code> — key-value pairs with O(1) average lookup</li>
<li><code>unordered_set&lt;T&gt;</code> — unique elements with O(1) average insert/find</li>
<li>Load factor = elements / buckets; rehash when <code>load_factor() &gt; max_load_factor()</code></li>
<li><code>reserve(n)</code> preallocates buckets to avoid rehashing during bulk insert</li>
<li>Custom hasher: <code>unordered_map&lt;Key, T, MyHash&gt;</code></li>
<li>No ordering guarantee — use <code>map</code>/<code>set</code> when sorted traversal is needed</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;unordered_map&gt;
#include &lt;string&gt;

// Symbol → last traded price cache
class PriceCache {
    std::unordered_map&lt;std::string, double&gt; cache_;
public:
    PriceCache() { cache_.reserve(1024); }  // avoid rehash for ~1000 symbols

    void update(const std::string&amp; sym, double price) {
        cache_[sym] = price;
    }

    std::optional&lt;double&gt; get(const std::string&amp; sym) const {
        auto it = cache_.find(sym);
        if (it == cache_.end()) return std::nullopt;
        return it-&gt;second;
    }

    std::size_t num_symbols() const { return cache_.size(); }
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/container/unordered_map" target="_blank">cppreference — unordered_map</a>
<a href="https://en.cppreference.com/w/cpp/container/unordered_set" target="_blank">cppreference — unordered_set</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-stdunordered_map/" target="_blank">LearnCpp — unordered_map</a>
</div>`
          },
          {
            name: "Ordered Containers",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p><code>map</code> and <code>set</code> are sorted associative containers implemented as red-black trees, providing O(log n) insert, erase, and lookup with ordered traversal. They model order books, ranked instrument lists, and any scenario requiring sorted key access.</p>
<p>Unlike unordered containers, iterators traverse elements in sorted order. <code>multimap</code> and <code>multiset</code> allow duplicate keys.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>std::map&lt;Key, T&gt;</code> — unique keys, sorted by key; backed by red-black tree</li>
<li><code>std::set&lt;T&gt;</code> — unique elements, sorted</li>
<li><code>multimap</code>/<code>multiset</code> — allow duplicate keys/elements</li>
<li><code>lower_bound(k)</code> / <code>upper_bound(k)</code> — O(log n) range queries</li>
<li>Custom comparator: <code>map&lt;Key, T, Compare&gt;</code> — e.g., sort prices descending for bids</li>
<li>Slower than hash maps for pure lookup, but essential when order matters</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;map&gt;
#include &lt;functional&gt;

// Order book side: price → total quantity (sorted ascending for asks)
using AskBook = std::map&lt;double, int&gt;;

// Bids: sorted descending — custom comparator
using BidBook = std::map&lt;double, int, std::greater&lt;double&gt;&gt;;

void add_order(BidBook&amp; book, double price, int qty) {
    book[price] += qty;
}

double best_bid(const BidBook&amp; book) {
    return book.empty() ? 0.0 : book.begin()-&gt;first;
}

int main() {
    BidBook bids;
    add_order(bids, 150.25, 100);
    add_order(bids, 150.30, 200);
    // bids: {150.30 → 200, 150.25 → 100} — highest first
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/container/map" target="_blank">cppreference — std::map</a>
<a href="https://en.cppreference.com/w/cpp/container/set" target="_blank">cppreference — std::set</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-stdmap/" target="_blank">LearnCpp — std::map</a>
</div>`
          },
          {
            name: "std::deque",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p><code>std::deque</code> (double-ended queue) supports O(1) insertion and removal at both ends, implemented as a sequence of fixed-size blocks rather than a single contiguous array. It is used for work-stealing queues, sliding window buffers, and task schedulers.</p>
<p>Unlike <code>vector</code>, deque does not guarantee contiguous memory, so it cannot be passed directly to SIMD or network APIs expecting a single block.</p>
<h4>Key Concepts</h4>
<ul>
<li>O(1) <code>push_front</code> / <code>push_back</code> / <code>pop_front</code> / <code>pop_back</code></li>
<li>Implemented as a map of fixed-size arrays — no full reallocation on growth</li>
<li>Random access via <code>operator[]</code> in O(1), but with slightly more overhead than vector</li>
<li>Not contiguous — <code>data()</code> is not available; cannot use with <code>memcpy</code> on whole container</li>
<li>Good for sliding-window statistics (moving average of last N ticks)</li>
<li>Middle insertion/erasure is O(n)</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;deque&gt;
#include &lt;numeric&gt;

// Sliding window moving average for tick prices
class MovingAverage {
    std::deque&lt;double&gt; window_;
    std::size_t max_size_;
    double sum_ = 0.0;
public:
    explicit MovingAverage(std::size_t n) : max_size_(n) {}

    void add(double price) {
        window_.push_back(price);
        sum_ += price;
        if (window_.size() &gt; max_size_) {
            sum_ -= window_.front();
            window_.pop_front();
        }
    }

    double average() const {
        return window_.empty() ? 0.0 : sum_ / window_.size();
    }
};

int main() {
    MovingAverage ma(20);
    ma.add(150.25);
    ma.add(150.30);
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/container/deque" target="_blank">cppreference — std::deque</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-stddeque/" target="_blank">LearnCpp — std::deque</a>
<a href="https://en.cppreference.com/w/cpp/container/deque/push_front" target="_blank">cppreference — push_front</a>
</div>`
          },
          {
            name: "Adapter Containers",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Container adapters wrap underlying containers and restrict the interface to a specific access pattern. <code>stack</code>, <code>queue</code>, and <code>priority_queue</code> model LIFO, FIFO, and priority-based processing — common patterns in event-driven trading architectures.</p>
<p>By default, <code>stack</code> and <code>queue</code> use <code>deque</code> as the underlying container; <code>priority_queue</code> uses <code>vector</code> with a max-heap.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>std::stack&lt;T&gt;</code> — LIFO: <code>push</code>, <code>pop</code>, <code>top</code>; used for undo/redo, DFS</li>
<li><code>std::queue&lt;T&gt;</code> — FIFO: <code>push</code>, <code>pop</code>, <code>front</code>; used for BFS, event queues</li>
<li><code>std::priority_queue&lt;T&gt;</code> — max-heap by default; <code>top()</code> returns highest priority</li>
<li>Specify underlying container: <code>stack&lt;T, std::vector&lt;T&gt;&gt;</code></li>
<li>Custom comparator for priority_queue: e.g., min-heap for earliest-deadline-first scheduling</li>
<li>Adapters provide intent-revealing interfaces — prefer over raw container operations</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;queue&gt;
#include &lt;functional&gt;
#include &lt;vector&gt;

struct Event {
    int64_t timestamp;
    int priority;
};

// Min-heap: process earliest timestamp first
auto cmp = [](const Event&amp; a, const Event&amp; b) {
    return a.timestamp &gt; b.timestamp;  // note: priority_queue is max-heap
};
std::priority_queue&lt;Event, std::vector&lt;Event&gt;, decltype(cmp)&gt; event_queue(cmp);

// FIFO order queue
std::queue&lt;int&gt; order_queue;
order_queue.push(1001);
order_queue.push(1002);

int next_order = order_queue.front();  // 1001
order_queue.pop();</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/container/stack" target="_blank">cppreference — std::stack</a>
<a href="https://en.cppreference.com/w/cpp/container/queue" target="_blank">cppreference — std::queue</a>
<a href="https://en.cppreference.com/w/cpp/container/priority_queue" target="_blank">cppreference — priority_queue</a>
</div>`
          }
        ]
      },
      {
        id: "oop",
        name: "Object Oriented\nProgramming",
        topics: [
          {
            name: "Classes and Structs",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Classes and structs are user-defined types that bundle data (member variables) and behavior (member functions). They are the building blocks of object-oriented design in trading systems — modeling orders, instruments, portfolios, and strategy components.</p>
<p>In C++, <code>class</code> and <code>struct</code> are nearly identical; the only default difference is that struct members are public by default, while class members are private.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>class</code> — default private access; use for types with invariants to enforce</li>
<li><code>struct</code> — default public access; use for plain data aggregates (PODs)</li>
<li>Access specifiers: <code>public</code>, <code>protected</code>, <code>private</code> control visibility</li>
<li>Member functions define behavior: <code>void execute()</code>, <code>double pnl() const</code></li>
<li>Encapsulation: hide internal state, expose a clean interface</li>
<li>In quant code, structs often model market data ticks; classes model behavior-rich entities</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;string&gt;
#include &lt;cstdint&gt;

// Plain data — use struct
struct Tick {
    int64_t timestamp_ns;
    double  price;
    int     volume;
};

// Behavior-rich entity — use class
class Position {
    std::string symbol_;
    int         qty_ = 0;
    double      avg_price_ = 0.0;
public:
    Position(std::string sym) : symbol_(std::move(sym)) {}

    void add_fill(int qty, double price) {
        double total_cost = avg_price_ * qty_ + price * qty;
        qty_ += qty;
        avg_price_ = qty_ != 0 ? total_cost / qty_ : 0.0;
    }

    double unrealized_pnl(double market_price) const {
        return (market_price - avg_price_) * qty_;
    }

    const std::string&amp; symbol() const { return symbol_; }
    int quantity() const { return qty_; }
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/classes" target="_blank">cppreference — Classes</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-classes/" target="_blank">LearnCpp — Classes</a>
<a href="https://isocpp.org/wiki/faq/classes-and-objects" target="_blank">isocpp.org — Classes FAQ</a>
</div>`
          },
          {
            name: "Constructor Initialization Lists",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Member initializer lists initialize members directly before the constructor body executes. They are required for const members, reference members, and base class construction, and are more efficient than assignment in the body (which default-constructs then assigns).</p>
<p>In HFT, correct initialization order prevents subtle bugs — members are initialized in declaration order, not initializer list order.</p>
<h4>Key Concepts</h4>
<ul>
<li>Syntax: <code>Class(args) : member_(val), ref_(other) { }</code></li>
<li>Members initialize in <strong>declaration order</strong>, not list order — match them!</li>
<li>Initializer lists are mandatory for <code>const</code> members, references, and base classes</li>
<li>More efficient: direct construction vs default-construct + assign in body</li>
<li>Delegating constructors (C++11): <code>Class() : Class(0) { }</code></li>
<li>Use initializer lists for all members when possible</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;string&gt;

class Order {
    const int         order_id_;     // must use initializer list
    std::string       symbol_;
    double            price_;
    int               qty_;
    const double&amp;     reference_px_; // reference member — must init in list
public:
    Order(int id, std::string sym, double price, int qty, const double&amp; ref)
        : order_id_(id)            // const — initializer list required
        , symbol_(std::move(sym))
        , price_(price)
        , qty_(qty)
        , reference_px_(ref)       // reference — initializer list required
    {
        // body runs after all members are initialized
    }

    bool is_profitable() const {
        return price_ &gt; reference_px_;
    }
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/initializer_list" target="_blank">cppreference — Member Initializers</a>
<a href="https://www.learncpp.com/cpp-tutorial/constructor-member-initializer-lists/" target="_blank">LearnCpp — Initializer Lists</a>
<a href="https://isocpp.org/wiki/faq/ctors#init-order" target="_blank">isocpp.org — Initialization Order</a>
</div>`
          },
          {
            name: "Inheritance Basics",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Inheritance models "is-a" relationships between types — a <code>LimitOrder</code> is an <code>Order</code>, a <code>EquityStrategy</code> is a <code>Strategy</code>. Virtual functions enable runtime polymorphism, allowing generic code to operate on base class pointers while calling derived class behavior.</p>
<p>In trading systems, inheritance structures strategy frameworks, execution algorithms, and market data feed handlers with a common interface.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>public</code> inheritance — "is-a" relationship; most common</li>
<li><code>protected</code> inheritance — limited visibility; rare in practice</li>
<li><code>private</code> inheritance — "implemented-in-terms-of"; rare</li>
<li><code>virtual</code> functions enable dynamic dispatch through base pointers</li>
<li><code>override</code> keyword (C++11) explicitly marks virtual overrides — catches typos</li>
<li>Always make base class destructors <code>virtual</code> if deleting through base pointer</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;string&gt;
#include &lt;iostream&gt;

class Strategy {
public:
    virtual ~Strategy() = default;
    virtual void on_tick(double price) = 0;  // pure virtual — must override
    virtual std::string name() const { return "BaseStrategy"; }
};

class MeanReversion : public Strategy {
    double threshold_;
public:
    explicit MeanReversion(double thresh) : threshold_(thresh) {}

    void on_tick(double price) override {
        // mean reversion logic...
    }

    std::string name() const override { return "MeanReversion"; }
};

void run_strategy(Strategy&amp; s, double price) {
    s.on_tick(price);  // dynamic dispatch to derived implementation
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/derived_class" target="_blank">cppreference — Derived Classes</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-inheritance/" target="_blank">LearnCpp — Inheritance</a>
<a href="https://en.cppreference.com/w/cpp/language/virtual" target="_blank">cppreference — Virtual Functions</a>
</div>`
          },
          {
            name: "Advanced Constructors",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Modern C++ provides specialized constructors for efficient object lifecycle management. Copy constructors duplicate objects; move constructors transfer ownership without copying. The <code>explicit</code> keyword prevents unintended implicit conversions that can cause bugs in financial APIs.</p>
<p>Understanding these is a prerequisite for RAII, smart pointers, and the Rule of Five in low-latency C++.</p>
<h4>Key Concepts</h4>
<ul>
<li>Copy constructor: <code>Class(const Class&amp; other)</code> — deep copy</li>
<li>Move constructor: <code>Class(Class&amp;&amp; other)</code> — transfer resources, leave source valid but empty</li>
<li><code>= default</code> asks compiler to generate special members</li>
<li><code>= delete</code> prevents copying/moving (e.g., for mutexes or file handles)</li>
<li><code>explicit</code> on single-arg constructors prevents implicit conversion</li>
<li>Delegating constructors: one constructor calls another in the initializer list</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;vector&gt;
#include &lt;string&gt;

class OrderBatch {
    std::vector&lt;int&gt; order_ids_;
public:
    OrderBatch() = default;

    // explicit prevents: OrderBatch b = 100; (implicit conversion)
    explicit OrderBatch(std::size_t capacity) {
        order_ids_.reserve(capacity);
    }

    // Copy — deep copy of all order IDs
    OrderBatch(const OrderBatch&amp; other) : order_ids_(other.order_ids_) {}

    // Move — transfer ownership, no allocation
    OrderBatch(OrderBatch&amp;&amp; other) noexcept
        : order_ids_(std::move(other.order_ids_)) {}

    // Delete copy assignment if moves are preferred
    OrderBatch&amp; operator=(const OrderBatch&amp;) = delete;
    OrderBatch&amp; operator=(OrderBatch&amp;&amp;) = default;
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/copy_constructor" target="_blank">cppreference — Copy Constructor</a>
<a href="https://en.cppreference.com/w/cpp/language/move_constructor" target="_blank">cppreference — Move Constructor</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-explicit-keyword/" target="_blank">LearnCpp — explicit</a>
</div>`
          },
          {
            name: "Operator Overloading",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Operator overloading lets user-defined types use natural syntax for arithmetic, comparison, and streaming. In quant finance, overloading <code>+</code>, <code>==</code>, <code>&lt;</code>, and <code>&lt;&lt;</code> makes price vectors, matrices, and order objects read like mathematical expressions.</p>
<p>Overload only operators with clear semantics. Comparison operators should be consistent and, since C++20, can be generated with <code>= default</code>.</p>
<h4>Key Concepts</h4>
<ul>
<li>Member vs free function: binary operators that modify left operand are members; symmetric ops (==, +) are often free functions</li>
<li><code>operator==</code>, <code>operator&lt;</code> — essential for sorting and container keys</li>
<li><code>operator&lt;&lt;</code> for stream output — must be a free function or friend</li>
<li><code>friend</code> functions access private members for symmetric operators</li>
<li>C++20: <code>auto operator&lt;=&gt;(const T&amp;) const = default;</code> generates all comparisons</li>
<li>Don't overload <code>&amp;&amp;</code>, <code>||</code>, or <code>,</code> — they lose short-circuit evaluation</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;iostream&gt;

struct Price {
    double value;
    explicit Price(double v) : value(v) {}

    // Comparison for sorting in order books
    auto operator&lt;=&gt;(const Price&amp; other) const = default;

    // Arithmetic — free function via friend
    friend Price operator+(Price a, Price b) {
        return Price{a.value + b.value};
    }

    // Stream output
    friend std::ostream&amp; operator&lt;&lt;(std::ostream&amp; os, const Price&amp; p) {
        return os &lt;&lt; p.value;
    }
};

int main() {
    Price a{150.25}, b{150.30};
    if (a &lt; b) std::cout &lt;&lt; a &lt;&lt; " is cheaper than " &lt;&lt; b &lt;&lt; '\\n';
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/operators" target="_blank">cppreference — Operators</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-overloading-the-io-operators/" target="_blank">LearnCpp — Operator Overloading</a>
<a href="https://en.cppreference.com/w/cpp/language/three_way_comparison" target="_blank">cppreference — &lt;=&gt;</a>
</div>`
          }
        ]
      },
      {
        id: "advanced",
        name: "Advanced Features",
        topics: [
          {
            name: "Type Aliasing",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Type aliases improve readability and maintainability by giving descriptive names to complex types. In quant codebases with deep template nesting, aliases like <code>using OrderId = uint64_t</code> or <code>using PriceMap = std::unordered_map&lt;std::string, double&gt;</code> make APIs self-documenting.</p>
<p>C++11's <code>using</code> syntax is preferred over <code>typedef</code> because it supports alias templates, which are essential for generic programming.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>typedef old_name new_name;</code> — C-style alias (legacy)</li>
<li><code>using new_name = old_name;</code> — modern alias syntax, more readable</li>
<li>Alias templates: <code>template&lt;typename T&gt; using Vec = std::vector&lt;T&gt;;</code></li>
<li>Use type aliases for function signatures: <code>using Handler = std::function&lt;void(const Tick&amp;)&gt;;</code></li>
<li>Strong typedefs (distinct types) require a wrapper class, not just an alias</li>
<li>Aliases don't create new types — <code>OrderId</code> and <code>uint64_t</code> are interchangeable</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;unordered_map&gt;
#include &lt;vector&gt;
#include &lt;functional&gt;
#include &lt;string&gt;
#include &lt;cstdint&gt;

using OrderId   = std::uint64_t;
using Symbol    = std::string;
using Price     = double;
using Quantity  = int;

using PositionBook = std::unordered_map&lt;Symbol, Quantity&gt;;
using PriceHistory = std::vector&lt;Price&gt;;

struct Tick { Price px; Quantity vol; };

template&lt;typename T&gt;
using Callback = std::function&lt;void(const T&amp;)&gt;;

using TickHandler = Callback&lt;Tick&gt;;

void register_handler(TickHandler handler) {
    // store and invoke on each tick
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/type_alias" target="_blank">cppreference — Type Alias</a>
<a href="https://en.cppreference.com/w/cpp/language/typedef" target="_blank">cppreference — typedef</a>
<a href="https://www.learncpp.com/cpp-tutorial/typedefs-and-type-aliases/" target="_blank">LearnCpp — Type Aliases</a>
</div>`
          },
          {
            name: "Exception Handling",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Exceptions provide a mechanism for error signaling that separates error handling from normal control flow. In trading systems, exceptions are typically reserved for exceptional conditions (configuration errors, connectivity failures) — not for hot-path control flow, where they introduce unpredictable latency.</p>
<p>The <code>noexcept</code> specifier documents functions that guarantee not to throw, enabling compiler optimizations and informing callers in move semantics.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>throw Exception("message")</code> — raises an exception, unwinding the stack</li>
<li><code>try { ... } catch (const std::exception&amp; e) { ... }</code> — catch by const reference</li>
<li>Catch most-derived type first; base class catches swallow derived exceptions</li>
<li><code>noexcept</code> on functions that must not throw — required for move constructors in containers</li>
<li>Never throw in destructors — leads to <code>std::terminate</code></li>
<li>In HFT hot paths: return error codes or <code>std::optional</code> instead of throwing</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;stdexcept&gt;
#include &lt;optional&gt;
#include &lt;string&gt;

class RiskLimitExceeded : public std::runtime_error {
public:
    explicit RiskLimitExceeded(const std::string&amp; msg)
        : std::runtime_error(msg) {}
};

// noexcept — safe for use in move operations
class OrderBook {
public:
    void add_order(double price, int qty) noexcept(false) {
        if (qty &lt;= 0)
            throw std::invalid_argument("quantity must be positive");
        if (qty &gt; 10'000)
            throw RiskLimitExceeded("exceeds max order size");
        // add to book...
    }
};

// Preferred hot-path pattern: no exceptions
std::optional&lt;int&gt; safe_submit(int qty) noexcept {
    if (qty &lt;= 0) return std::nullopt;
    return qty;
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/exceptions" target="_blank">cppreference — Exceptions</a>
<a href="https://en.cppreference.com/w/cpp/language/noexcept" target="_blank">cppreference — noexcept</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-exceptions/" target="_blank">LearnCpp — Exceptions</a>
</div>`
          },
          {
            name: "Dynamic Casting",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p><code>dynamic_cast</code> performs runtime type checking for polymorphic class hierarchies. It safely downcasts a base pointer/reference to a derived type, returning <code>nullptr</code> (pointers) or throwing <code>std::bad_cast</code> (references) on failure.</p>
<p>It requires RTTI (Runtime Type Information) and a virtual function in the base class. In latency-sensitive code, prefer virtual dispatch or <code>std::variant</code> over dynamic_cast.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>dynamic_cast&lt;Derived*&gt;(base_ptr)</code> — returns nullptr if cast fails</li>
<li><code>dynamic_cast&lt;Derived&amp;&gt;(base_ref)</code> — throws <code>std::bad_cast</code> on failure</li>
<li>Requires polymorphic base class (at least one virtual function)</li>
<li><code>typeid(obj)</code> returns <code>std::type_info</code> for the dynamic type</li>
<li>RTTI has runtime cost — disable with <code>-fno-rtti</code> in performance-critical builds</li>
<li>Prefer static_cast when type is known; dynamic_cast when type is uncertain</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;typeinfo&gt;
#include &lt;iostream&gt;
#include &lt;memory&gt;

class Order { public: virtual ~Order() = default; };
class LimitOrder : public Order { public: double price; };
class MarketOrder : public Order {};

void process(Order* order) {
    // Safe downcast — check before use
    if (auto* limit = dynamic_cast&lt;LimitOrder*&gt;(order)) {
        std::cout &lt;&lt; "Limit order at " &lt;&lt; limit-&gt;price &lt;&lt; '\\n';
    } else if (auto* mkt = dynamic_cast&lt;MarketOrder*&gt;(order)) {
        std::cout &lt;&lt; "Market order\\n";
    }

    // typeid for runtime type name
    std::cout &lt;&lt; "Type: " &lt;&lt; typeid(*order).name() &lt;&lt; '\\n';
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/dynamic_cast" target="_blank">cppreference — dynamic_cast</a>
<a href="https://en.cppreference.com/w/cpp/types/type_info" target="_blank">cppreference — typeid</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-dynamic-casting/" target="_blank">LearnCpp — Dynamic Casting</a>
</div>`
          },
          {
            name: "RTTI, std::any, and std::variant",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>Runtime Type Information (RTTI) enables querying and casting object types at runtime. <code>std::any</code> holds any copyable value with type-safe retrieval, while <code>std::variant</code> is a type-safe union — both are alternatives to inheritance-based polymorphism for heterogeneous data.</p>
<p>In trading systems, <code>std::variant</code> models message types in market data feeds; <code>std::visit</code> dispatches to the correct handler without virtual function overhead.</p>
<h4>Key Concepts</h4>
<ul>
<li>RTTI: <code>typeid</code> and <code>dynamic_cast</code> — requires <code>-frtti</code> compiler flag</li>
<li><code>std::any</code> — type-erased container; use <code>any_cast&lt;T&gt;</code> to retrieve (throws on mismatch)</li>
<li><code>std::variant&lt;Ts...&gt;</code> — holds exactly one of the listed types</li>
<li><code>std::visit(visitor, variant)</code> — dispatches to the active type's handler</li>
<li><code>std::get&lt;T&gt;(var)</code> — access by type; throws <code>std::bad_variant_access</code> if wrong type</li>
<li>Prefer <code>variant</code> over <code>any</code> when the set of types is known at compile time</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;variant&gt;
#include &lt;any&gt;
#include &lt;string&gt;
#include &lt;iostream&gt;

struct NewOrder  { std::string symbol; double price; int qty; };
struct Cancel    { int order_id; };
struct Fill      { int order_id; double fill_price; int fill_qty; };

using Message = std::variant&lt;NewOrder, Cancel, Fill&gt;;

void dispatch(const Message&amp; msg) {
    std::visit([](auto&amp;&amp; arg) {
        using T = std::decay_t&lt;decltype(arg)&gt;;
        if constexpr (std::is_same_v&lt;T, NewOrder&gt;) {
            std::cout &lt;&lt; "New: " &lt;&lt; arg.symbol &lt;&lt; '\\n';
        } else if constexpr (std::is_same_v&lt;T, Cancel&gt;) {
            std::cout &lt;&lt; "Cancel: " &lt;&lt; arg.order_id &lt;&lt; '\\n';
        } else if constexpr (std::is_same_v&lt;T, Fill&gt;) {
            std::cout &lt;&lt; "Fill: " &lt;&lt; arg.fill_price &lt;&lt; '\\n';
        }
    }, msg);
}

// std::any for plugin/config systems with unknown types
std::any config_value = std::string("NYSE");
auto sym = std::any_cast&lt;std::string&gt;(config_value);</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/utility/variant" target="_blank">cppreference — std::variant</a>
<a href="https://en.cppreference.com/w/cpp/utility/any" target="_blank">cppreference — std::any</a>
<a href="https://en.cppreference.com/w/cpp/utility/variant/visit" target="_blank">cppreference — std::visit</a>
</div>`
          }
        ]
      }
    ],
    connections: [
      { from: "syntax", to: "pointers" },
      { from: "pointers", to: "templates" },
      { from: "pointers", to: "oop" },
      { from: "templates", to: "stl" },
      { from: "stl", to: "advanced" },
      { from: "oop", to: "advanced" }
    ],
    layout: {
      syntax: { x: 10, y: 50 },
      pointers: { x: 25, y: 50 },
      templates: { x: 42, y: 25 },
      stl: { x: 58, y: 25 },
      oop: { x: 50, y: 75 },
      advanced: { x: 75, y: 50 }
    }
  },

  csfundamentals: {
    title: "CS for Quants roadmap",
    totalTopics: 42,
    modules: [
      {
        id: "cpubasics",
        name: "CPU Architecture\nBasics",
        topics: [
          {
            name: "Bitwise Operations",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Bitwise operations manipulate individual bits in integers at the hardware level — the fastest possible way to encode, decode, and filter data. In HFT systems, they appear in order book flags, FIX/FAST protocol parsing, bloom filters, and compact market data structures.</p>
<p>Understanding AND, OR, XOR, and shift operations lets you pack multiple fields into a single machine word, test flags without branches, and implement power-of-2 ring buffers with mask arithmetic.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>&amp;</code> (AND) — mask bits; <code>|</code> (OR) — set bits; <code>^</code> (XOR) — toggle/compare</li>
<li><code>&lt;&lt;</code> left shift multiplies by 2; <code>&gt;&gt;</code> right shift divides (arithmetic vs logical)</li>
<li>Power-of-2 alignment: <code>align_up(x, 64) = (x + 63) &amp; ~63</code></li>
<li>Test bit <code>n</code>: <code>(x &amp; (1 &lt;&lt; n)) != 0</code>; clear bit: <code>x &amp; ~(1 &lt;&lt; n)</code></li>
<li>Branchless min: <code>x ^ ((x ^ y) &amp; -(x &lt; y))</code> — avoids mispredicted branches</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;cstdint&gt;

// Pack order flags into a single byte for wire format
constexpr uint8_t FLAG_BUY  = 1 &lt;&lt; 0;
constexpr uint8_t FLAG_IOC  = 1 &lt;&lt; 1;
constexpr uint8_t FLAG_SHORT = 1 &lt;&lt; 2;

uint8_t pack_flags(bool buy, bool ioc, bool short_sell) {
    return (buy ? FLAG_BUY : 0) | (ioc ? FLAG_IOC : 0)
         | (short_sell ? FLAG_SHORT : 0);
}

// Ring buffer index wrap without modulo (size must be power of 2)
uint32_t next_index(uint32_t idx, uint32_t mask) {
    return (idx + 1) &amp; mask;  // mask = size - 1
}

// Count set bits in a price level bitmap
int popcount(uint64_t bitmap) {
    return __builtin_popcountll(bitmap);
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/operator_arithmetic" target="_blank">cppreference — Bitwise Operators</a>
<a href="https://graphics.stanford.edu/~seander/bithacks.html" target="_blank">Stanford Bit Hacks</a>
<a href="https://gcc.gnu.org/onlinedocs/gcc/Other-Builtins.html" target="_blank">GCC Built-in Functions</a>
</div>`
          },
          {
            name: "Binary Representation of Types",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Every value in a computer is stored as a sequence of bits. Understanding how integers, floats, and characters are encoded is essential for binary protocol work, cross-platform data exchange, and avoiding subtle precision bugs in pricing engines.</p>
<p>Integers use two's complement; floating-point numbers follow IEEE 754. Misinterpreting these representations causes order rejections, checksum failures, and P&amp;L discrepancies.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Two's complement</strong>: MSB is sign bit; range for <code>int32_t</code> is −2³¹ to 2³¹−1</li>
<li><strong>IEEE 754 double</strong>: 1 sign + 11 exponent + 52 mantissa bits; not all decimals are exact</li>
<li><strong>Fixed-point</strong> alternative: store prices as <code>int64_t</code> in ticks (e.g., 15025 = $150.25)</li>
<li>Type punning via <code>memcpy</code> or <code>std::bit_cast</code> (C++20) — never via union aliasing in portable code</li>
<li>Char is 1 byte; <code>int</code> size is platform-dependent — use <code>&lt;cstdint&gt;</code> types</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;cstdint&gt;
#include &lt;bit&gt;       // C++20
#include &lt;cstring&gt;
#include &lt;iostream&gt;

// Fixed-point price: avoids float rounding in matching
struct Price {
    int64_t ticks;  // price * 10000
    double to_double() const { return ticks / 10000.0; }
};

// Inspect raw bits of a double (debugging wire format issues)
void inspect_double(double d) {
    uint64_t bits;
    std::memcpy(&amp;bits, &amp;d, sizeof(bits));
    std::cout &lt;&lt; "hex: 0x" &lt;&lt; std::hex &lt;&lt; bits &lt;&lt; std::dec &lt;&lt; "\\n";
}

// C++20 type-safe bit reinterpretation
float int_bits_to_float(uint32_t raw) {
    return std::bit_cast&lt;float&gt;(raw);
}</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Two%27s_complement" target="_blank">Wikipedia — Two's Complement</a>
<a href="https://en.wikipedia.org/wiki/IEEE_754" target="_blank">Wikipedia — IEEE 754</a>
<a href="https://en.cppreference.com/w/cpp/types/integer" target="_blank">cppreference — Fixed-Width Integers</a>
</div>`
          },
          {
            name: "Byte Order and Endianness",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Endianness defines the byte order in which multi-byte values are stored in memory. x86-64 is little-endian (least significant byte first); many network protocols use big-endian (network byte order). Trading systems parsing multicast feeds must handle byte order correctly.</p>
<p>Endian mismatches cause prices like $150.25 to appear as garbage values — a common source of production incidents when connecting to exchange feeds.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Little-endian</strong>: LSB at lowest address (Intel/AMD x86-64)</li>
<li><strong>Big-endian</strong>: MSB at lowest address (network byte order)</li>
<li><code>htons()</code>/<code>htonl()</code> convert host to network; <code>ntohs()</code>/<code>ntohl()</code> reverse</li>
<li>Wire protocols (FIX, ITCH, OUCH) specify field endianness explicitly</li>
<li>Use <code>std::endian</code> (C++20) or compile-time checks for portable code</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;cstdint&gt;
#include &lt;arpa/inet.h&gt;  // htons, ntohl

// Parse a big-endian uint32 from a multicast packet buffer
uint32_t read_be32(const uint8_t* buf) {
    return (uint32_t(buf[0]) &lt;&lt; 24) | (uint32_t(buf[1]) &lt;&lt; 16)
         | (uint32_t(buf[2]) &lt;&lt; 8)  |  uint32_t(buf[3]);
}

// Write little-endian uint64 (x86 native layout)
void write_le64(uint8_t* buf, uint64_t val) {
    for (int i = 0; i &lt; 8; ++i)
        buf[i] = static_cast&lt;uint8_t&gt;(val &gt;&gt; (8 * i));
}

// Runtime endian detection
bool is_little_endian() {
    uint16_t x = 0x0001;
    return *reinterpret_cast&lt;uint8_t*&gt;(&amp;x) == 0x01;
}</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Endianness" target="_blank">Wikipedia — Endianness</a>
<a href="https://man7.org/linux/man-pages/man3/htonl.3.html" target="_blank">Linux man — htonl</a>
<a href="https://en.cppreference.com/w/cpp/types/endian" target="_blank">cppreference — std::endian</a>
</div>`
          },
          {
            name: "CPU Registers and Assembly Instructions",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>CPU registers are the fastest storage a processor has — directly accessible in a single clock cycle. Understanding x86-64 registers and basic assembly helps you read compiler output, profile hot paths, and reason about syscall overhead in trading systems.</p>
<p>General-purpose registers hold operands for arithmetic, addresses for memory access, and return values. Knowing the register file layout explains calling conventions and why certain variables stay in registers.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>RAX, RBX, RCX, RDX</strong> — general purpose; <strong>RSP</strong> stack pointer; <strong>RBP</strong> frame pointer</li>
<li><strong>RDI, RSI</strong> — 1st/2nd function arguments (System V AMD64 ABI)</li>
<li><code>mov</code> loads/stores; <code>add</code>/<code>sub</code> arithmetic; <code>cmp</code> + <code>jcc</code> for branches</li>
<li><code>rax</code> holds integer return values; XMM0 holds floating-point returns</li>
<li>Inspect with <code>objdump -d</code> or <code>gcc -S</code> to see what the compiler generates</li>
</ul>
<h4>Code Example</h4>
<pre><code>// C++ source
int64_t accumulate(const int32_t* prices, int n) {
    int64_t sum = 0;
    for (int i = 0; i &lt; n; ++i)
        sum += prices[i];
    return sum;
}

// Typical x86-64 assembly (gcc -O2 -S):
//   mov    rax, 0          ; sum = 0
//   test   edx, edx        ; if n == 0
//   jle    .done
// .loop:
//   movsxd rcx, DWORD PTR [rsi + rax*4]  ; load prices[i]
//   add    rdx, rcx        ; sum += prices[i]
//   inc    rax
//   cmp    rax, rdi
//   jl     .loop
// .done:
//   mov    rax, rdx        ; return sum in rax

// Inline asm for reading timestamp counter (cycle counting)
#include &lt;cstdint&gt;
uint64_t rdtsc() {
    uint32_t lo, hi;
    asm volatile("rdtsc" : "=a"(lo), "=d"(hi));
    return (uint64_t(hi) &lt;&lt; 32) | lo;
}</code></pre>
<div class="resources">
<a href="https://www.felixcloutier.com/x86/" target="_blank">Felix Cloutier — x86 Instruction Reference</a>
<a href="https://wiki.osdev.org/System_V_ABI" target="_blank">OSDev — System V AMD64 ABI</a>
<a href="https://godbolt.org/" target="_blank">Compiler Explorer (Godbolt)</a>
</div>`
          },
          {
            name: "CPU Cache Hierarchy and Prefetching",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Modern CPUs access L1 cache in ~4 cycles but DRAM in ~200+ cycles. The cache hierarchy (L1 → L2 → L3 → RAM) is the single biggest factor in real-world performance for order books, market data parsers, and strategy loops.</p>
<p>Data is fetched in cache lines (typically 64 bytes). Accessing one element pulls an entire line — designing data structures with spatial and temporal locality can yield 10–100× speedups.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>L1</strong> (~32 KB, ~4 cycles) per core; <strong>L2</strong> (~256 KB); <strong>L3</strong> shared (~30+ MB)</li>
<li><strong>Cache line</strong> = 64 bytes; false sharing occurs when two threads write different vars on same line</li>
<li><strong>Spatial locality</strong>: access nearby memory (arrays &gt; linked lists)</li>
<li><strong>Temporal locality</strong>: reuse recently accessed data (keep hot state compact)</li>
<li><code>__builtin_prefetch(ptr, 0, 3)</code> hints the CPU to load data early</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;cstdint&gt;

// BAD: linked list — each node is a cache miss
struct Node { int price; Node* next; };

// GOOD: array of structs — sequential access, one miss per cache line
struct Level {
    int64_t price;
    int32_t qty;
    int32_t orders;
};
Level book[1000];

// Prefetch next cache line while processing current
void process_ticks(const double* prices, int n) {
    for (int i = 0; i &lt; n; ++i) {
        if (i + 16 &lt; n)
            __builtin_prefetch(&amp;prices[i + 16], 0, 1);
        // ... use prices[i]
    }
}

// Pad to avoid false sharing between threads
struct alignas(64) PaddedCounter {
    int64_t count;
    char pad[64 - sizeof(int64_t)];
};</code></pre>
<div class="resources">
<a href="https://people.freebsd.org/~lstewart/articles/cpumemory.pdf" target="_blank">Ulrich Drepper — What Every Programmer Should Know About Memory</a>
<a href="https://en.wikipedia.org/wiki/CPU_cache" target="_blank">Wikipedia — CPU Cache</a>
<a href="https://www.intel.com/content/www/us/en/developer/articles/technical/optimizing-application-performance-on-intel-architecture.html" target="_blank">Intel — Cache Optimization</a>
</div>`
          },
          {
            name: "Pipelined Processors and Instruction-Level Parallelism",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Modern CPUs don't execute one instruction at a time — they pipeline instructions through fetch, decode, execute, and writeback stages, processing multiple instructions simultaneously. Superscalar designs issue several instructions per cycle.</p>
<p>Pipeline stalls from data hazards, control hazards (branches), and structural hazards directly impact latency-sensitive code. Understanding ILP helps you write code the CPU can execute in parallel.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Pipeline stages</strong>: IF → ID → EX → MEM → WB (simplified 5-stage model)</li>
<li><strong>Data hazard</strong>: instruction needs result not yet available — causes stall or forwarding</li>
<li><strong>Control hazard</strong>: branch misprediction flushes the pipeline (~15–20 cycles)</li>
<li><strong>Superscalar</strong>: multiple execution units per cycle (e.g., 4-wide issue)</li>
<li>Independent operations in tight loops enable out-of-order parallelism</li>
</ul>
<h4>Code Example</h4>
<pre><code>// Pipeline-friendly: independent accumulators (ILP)
void sum4_arrays(const float* a, const float* b,
               const float* c, const float* d,
               float* out, int n) {
    for (int i = 0; i &lt; n; ++i)
        out[i] = a[i] + b[i] + c[i] + d[i];
    // CPU can execute all 4 loads and adds in parallel
}

// Pipeline stall: each iteration depends on previous
int fibonacci(int n) {
    int a = 0, b = 1;
    for (int i = 2; i &lt;= n; ++i) {
        int tmp = a + b;  // data dependency chain
        a = b;
        b = tmp;
    }
    return b;
}

// Measure pipeline impact of branches vs branchless
int count_positive(const int* arr, int n) {
    int count = 0;
    for (int i = 0; i &lt; n; ++i)
        count += (arr[i] &gt; 0);  // cmov-friendly, no branch
    return count;
}</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Instruction_pipelining" target="_blank">Wikipedia — Instruction Pipelining</a>
<a href="https://en.wikipedia.org/wiki/Superscalar_processor" target="_blank">Wikipedia — Superscalar Processor</a>
<a href="https://www.agner.org/optimize/" target="_blank">Agner Fog — Optimization Manuals</a>
</div>`
          },
          {
            name: "Odd one out!",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>This topic tests your integrated understanding of CPU architecture concepts. Given a set of statements about caches, pipelines, registers, and bit manipulation, identify which claim is incorrect and explain why.</p>
<p>Quiz-style problems mirror real debugging scenarios: "Why is this code slow?" or "Which optimization won't help?" — skills essential when tuning production trading systems.</p>
<h4>Key Concepts</h4>
<ul>
<li>Cache lines are 64 bytes on x86 — not 32 or 128 (platform-specific but 64 is standard)</li>
<li>Left shift by 1 is not always faster than multiply — compilers optimize both equally</li>
<li>L1 cache is per-core; L3 is typically shared across cores</li>
<li>Branch prediction helps control hazards but cannot eliminate data dependencies</li>
<li>Prefetching helps only when access patterns are predictable</li>
</ul>
<h4>Code Example</h4>
<pre><code>// Quiz: Which optimization is WRONG for this hot loop?
void update_book(Level* levels, int n) {
    for (int i = 0; i &lt; n; ++i)
        levels[i].qty += 1;
}

// A) Replace linked list with contiguous array        ✓ Correct
// B) Add __builtin_prefetch for levels[i+8]           ✓ Correct
// C) Use modulo (i % 1024) for index wrapping           ✗ ODD ONE OUT
//    Modulo is slow; use bitmask when size is power of 2:
//    idx = (idx + 1) &amp; 1023;
// D) Pad struct to 64 bytes to avoid false sharing    ✓ Correct

// Another: Which statement is FALSE?
// "Doubling array size always halves cache misses"
// FALSE — if working set exceeds cache, misses depend
// on access pattern, not just array size.
</code></pre>
<div class="resources">
<a href="https://www.agner.org/optimize/microarchitecture.pdf" target="_blank">Agner Fog — Microarchitecture Guide</a>
<a href="https://people.freebsd.org/~lstewart/articles/cpumemory.pdf" target="_blank">Drepper — Memory Article</a>
<a href="https://godbolt.org/" target="_blank">Compiler Explorer — Verify Claims</a>
</div>`
          }
        ]
      },
      {
        id: "cpuadvanced",
        name: "CPU Architecture\nAdvanced",
        topics: [
          {
            name: "Branch Prediction",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>When a CPU encounters a conditional branch, it must guess the outcome before the condition is evaluated. A misprediction flushes the pipeline, costing 15–20 cycles. In HFT hot paths with millions of branches per second, prediction accuracy directly affects latency.</p>
<p>Modern CPUs use dynamic predictors (branch history tables, BTB) that learn from past behavior. Writing branchless or predictable code is a core low-latency skill.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Static prediction</strong>: always taken or not taken — simple but inaccurate</li>
<li><strong>Dynamic prediction</strong>: BTB + branch history buffer learn per-branch patterns</li>
<li>Predictable branches (rare error paths) are free; unpredictable random branches hurt</li>
<li><code>[[likely]]</code>/<code>[[unlikely]]</code> (C++20) hint the compiler about branch frequency</li>
<li>Branchless code uses <code>cmov</code> or bit tricks — eliminates control hazard entirely</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;cstdint&gt;

// BAD: unpredictable branch in hot loop
int clamp_branch(int x, int lo, int hi) {
    if (x &lt; lo) return lo;
    if (x &gt; hi) return hi;
    return x;
}

// GOOD: branchless clamp
int clamp_branchless(int x, int lo, int hi) {
    x = x &lt; lo ? lo : x;
    x = x &gt; hi ? hi : x;
    return x;  // compiler emits cmov, not jumps
}

// Mark error path as unlikely
[[likely]] bool validate_order(int qty, double price) {
    if (qty &lt;= 0) [[unlikely]] return false;
    if (price &lt;= 0.0) [[unlikely]] return false;
    return true;
}</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Branch_predictor" target="_blank">Wikipedia — Branch Predictor</a>
<a href="https://www.agner.org/optimize/microarchitecture.pdf" target="_blank">Agner Fog — Branch Prediction</a>
<a href="https://en.cppreference.com/w/cpp/language/attributes/likely" target="_blank">cppreference — likely/unlikely</a>
</div>`
          },
          {
            name: "Advanced Cache Analysis and Optimization",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Beyond basic cache awareness, production HFT systems require profiling cache misses, eliminating false sharing, and designing cache-oblivious algorithms that perform well regardless of cache size.</p>
<p>Tools like <code>perf stat</code> and Intel VTune reveal L1/L2/L3 miss rates. A single false-sharing bug between strategy threads can cost microseconds per event.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Cache miss types</strong>: compulsory (cold), capacity (working set too large), conflict (mapping)</li>
<li><strong>False sharing</strong>: independent variables on same 64-byte line cause coherence traffic</li>
<li><strong>Cache-oblivious</strong>: recursive blocking (tiling) works well at any cache level</li>
<li>Measure with <code>perf stat -e cache-misses,cache-references</code></li>
<li>Structure-of-Arrays (SoA) vs Array-of-Structs (AoS) affects vectorization and cache use</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;cstdint&gt;

// FALSE SHARING: two threads increment adjacent counters
struct BadCounters {
    int64_t strategy_a_orders;  // same cache line!
    int64_t strategy_b_orders;
};

// FIX: pad each counter to its own cache line
struct alignas(64) GoodCounter { int64_t value; };

// Cache-oblivious matrix transpose (tiling)
void transpose_blocked(const float* src, float* dst,
                       int N, int block = 64) {
    for (int ii = 0; ii &lt; N; ii += block)
        for (int jj = 0; jj &lt; N; jj += block)
            for (int i = ii; i &lt; std::min(ii+block, N); ++i)
                for (int j = jj; j &lt; std::min(jj+block, N); ++j)
                    dst[j*N + i] = src[i*N + j];
}

// Profile: perf stat -e L1-dcache-load-misses ./trader</code></pre>
<div class="resources">
<a href="https://people.freebsd.org/~lstewart/articles/cpumemory.pdf" target="_blank">Drepper — Memory Guide</a>
<a href="https://www.intel.com/content/www/us/en/docs/vtune-profiler/user-guide/2023-0/top-down-microarchitecture-analysis-method.html" target="_blank">Intel VTune — Cache Analysis</a>
<a href="https://man7.org/linux/man-pages/man1/perf-stat.1.html" target="_blank">perf-stat man page</a>
</div>`
          },
          {
            name: "Instruction Reordering and Out-of-Order Execution",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Modern CPUs don't execute instructions in program order. Out-of-order (OoO) execution reorders independent instructions to keep execution units busy, using Tomasulo's algorithm with reservation stations and a reorder buffer (ROB).</p>
<p>For HFT engineers, this means the CPU may execute memory operations before earlier instructions complete — making memory ordering and atomic semantics critical for lock-free data structures.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Reservation stations</strong>: hold instructions waiting for operands</li>
<li><strong>ROB</strong>: ensures in-order retirement despite OoO execution</li>
<li><strong>Register renaming</strong>: eliminates false dependencies (WAR, WAW hazards)</li>
<li>Compiler/CPU may reorder independent loads/stores — use atomics for cross-thread visibility</li>
<li>Memory barriers (<code>std::atomic</code> with ordering) prevent harmful reordering</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;atomic&gt;
#include &lt;thread&gt;

// CPU may reorder plain loads/stores — broken for IPC
int data = 0;
bool ready = false;

// CORRECT: atomics enforce ordering between threads
std::atomic&lt;int&gt;  shared_data{0};
std::atomic&lt;bool&gt; data_ready{false};

void producer() {
    shared_data.store(42, std::memory_order_relaxed);
    data_ready.store(true, std::memory_order_release);
}

void consumer() {
    while (!data_ready.load(std::memory_order_acquire))
        ;  // spin
    int val = shared_data.load(std::memory_order_relaxed);
    // guaranteed to see 42
}

// OoO win: independent ops execute in parallel
void process(double* a, double* b, double* c, int n) {
    for (int i = 0; i &lt; n; ++i) {
        a[i] = a[i] * 2.0;   // independent
        b[i] = b[i] + 1.0;   // can run OoO with above
        c[i] = a[i] + b[i];
    }
}</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Tomasulo%27s_algorithm" target="_blank">Wikipedia — Tomasulo's Algorithm</a>
<a href="https://en.wikipedia.org/wiki/Out-of-order_execution" target="_blank">Wikipedia — Out-of-Order Execution</a>
<a href="https://en.cppreference.com/w/cpp/atomic/memory_order" target="_blank">cppreference — Memory Order</a>
</div>`
          },
          {
            name: "Vectorization, SIMD, and AVX-512",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>SIMD (Single Instruction, Multiple Data) processes multiple values in one instruction using wide vector registers. SSE (128-bit), AVX2 (256-bit), and AVX-512 (512-bit) can speed up pricing, risk calculations, and market data normalization by 4–16×.</p>
<p>HFT systems use intrinsics for hand-tuned hot paths and rely on compiler auto-vectorization (<code>-O3 -march=native</code>) for loops with simple, contiguous access patterns.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>SSE</strong>: 4× float or 2× double per instruction (128-bit XMM registers)</li>
<li><strong>AVX2</strong>: 8× float or 4× double (256-bit YMM registers)</li>
<li><strong>AVX-512</strong>: 16× float; may downclock CPU on some Intel chips</li>
<li>Intrinsics: <code>_mm256_add_pd</code>, <code>_mm512_mul_ps</code> etc. (immintrin.h)</li>
<li>Auto-vectorization needs: no aliasing, contiguous data, no function calls in loop</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;immintrin.h&gt;

// AVX2: add 4 doubles at once
void add_arrays_avx2(const double* a, const double* b,
                     double* out, int n) {
    int i = 0;
    for (; i + 4 &lt;= n; i += 4) {
        __m256d va = _mm256_loadu_pd(&amp;a[i]);
        __m256d vb = _mm256_loadu_pd(&amp;b[i]);
        __m256d sum = _mm256_add_pd(va, vb);
        _mm256_storeu_pd(&amp;out[i], sum);
    }
    for (; i &lt; n; ++i) out[i] = a[i] + b[i];  // remainder
}

// Compiler hint for auto-vectorization
void scale_prices(float* prices, float factor, int n) {
    #pragma GCC ivdep
    for (int i = 0; i &lt; n; ++i)
        prices[i] *= factor;
}

// Compile: g++ -O3 -mavx2 -o simd_test main.cpp</code></pre>
<div class="resources">
<a href="https://www.intel.com/content/www/us/en/docs/intrinsics-guide/index.html" target="_blank">Intel Intrinsics Guide</a>
<a href="https://gcc.gnu.org/projects/tree-ssa/vectorization.html" target="_blank">GCC — Auto-Vectorization</a>
<a href="https://en.wikipedia.org/wiki/AVX-512" target="_blank">Wikipedia — AVX-512</a>
</div>`
          },
          {
            name: "NUMA Architecture",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>Non-Uniform Memory Access (NUMA) means each CPU socket has local memory that is faster to access than remote memory on another socket. On dual-socket trading servers, ignoring NUMA can double memory latency and destroy throughput.</p>
<p>Pin threads to cores, allocate memory on the local NUMA node, and use <code>numactl</code> to control placement. This is standard practice for production HFT deployments.</p>
<h4>Key Concepts</h4>
<ul>
<li>Each socket = one NUMA node with local DRAM (~80 ns) vs remote (~140+ ns)</li>
<li><code>numactl --hardware</code> shows topology; <code>lstopo</code> visualizes it</li>
<li><code>numactl --cpunodebind=0 --membind=0 ./trader</code> pins to node 0</li>
<li><code>mbind()</code>, <code>set_mempolicy()</code> for programmatic NUMA-aware allocation</li>
<li>Cross-node shared memory (IPC) requires careful design to avoid remote access</li>
</ul>
<h4>Code Example</h4>
<pre><code>#define _GNU_SOURCE
#include &lt;numa.h&gt;
#include &lt;numaif.h&gt;
#include &lt;sched.h&gt;
#include &lt;pthread.h&gt;

// Allocate on specific NUMA node
void* alloc_on_node(size_t size, int node) {
    void* ptr = numa_alloc_onnode(size, node);
    if (!ptr) return nullptr;
    // touch pages to fault them in on the correct node
    memset(ptr, 0, size);
    return ptr;
}

// Pin thread to core 4 (typically on node 0)
void pin_to_core(int core_id) {
    cpu_set_t cpuset;
    CPU_ZERO(&amp;cpuset);
    CPU_SET(core_id, &amp;cpuset);
    pthread_setaffinity_np(pthread_self(), sizeof(cpuset), &amp;cpuset);
}

// Launch with: numactl --cpunodebind=0 --membind=0 ./engine</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Non-uniform_memory_access" target="_blank">Wikipedia — NUMA</a>
<a href="https://man7.org/linux/man-pages/man8/numactl.8.html" target="_blank">numactl man page</a>
<a href="https://www.kernel.org/doc/html/latest/vm/numa.html" target="_blank">Linux Kernel — NUMA</a>
</div>`
          }
        ]
      },
      {
        id: "os",
        name: "Operating Systems",
        topics: [
          {
            name: "Process vs Threads",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>A process is an independent program instance with its own virtual address space, file descriptors, and OS resources. Threads are lightweight execution units within a process that share memory — enabling fast communication but requiring synchronization.</p>
<p>HFT systems typically use multiple threads per process (market data, order entry, risk) for low-latency shared-state access, reserving separate processes for fault isolation.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Process</strong>: isolated address space; crash doesn't affect others; higher creation cost</li>
<li><strong>Thread</strong>: shared heap/globals; fast context switch (~1 μs); needs mutexes/atomics</li>
<li>Process creation via <code>fork()</code> + <code>exec()</code>; threads via <code>pthread_create()</code> or <code>std::thread</code></li>
<li>Use processes for: separate strategies, sandboxing; threads for: parallel hot paths</li>
<li>Linux is 1:1 threading model — each pthread maps to a kernel task</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;thread&gt;
#include &lt;atomic&gt;
#include &lt;vector&gt;

// Shared state between threads in same process
std::atomic&lt;int64_t&gt; order_count{0};
OrderBook book;  // shared, needs synchronization

void market_data_thread() {
    while (running) {
        auto tick = feed.next();
        book.update(tick);  // shared memory — fast
        order_count.fetch_add(1, std::memory_order_relaxed);
    }
}

int main() {
    std::thread md(market_data_thread);
    std::thread oe(order_entry_thread);
    md.join(); oe.join();
}

// Separate process: fork for isolation
// pid_t pid = fork();
// if (pid == 0) { exec_strategy(); }  // child</code></pre>
<div class="resources">
<a href="https://man7.org/linux/man-pages/man2/fork.2.html" target="_blank">Linux man — fork</a>
<a href="https://en.cppreference.com/w/cpp/thread/thread" target="_blank">cppreference — std::thread</a>
<a href="https://en.wikipedia.org/wiki/Thread_(computing)" target="_blank">Wikipedia — Threads</a>
</div>`
          },
          {
            name: "Process Memory Model",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Each Linux process has a virtual address space divided into segments: text (code), data (initialized globals), BSS (uninitialized globals), heap (dynamic allocation), and stack (local variables, call frames). Understanding this layout is essential for debugging segfaults and optimizing memory placement.</p>
<p>In trading systems, large order books and market data buffers live on the heap; hot local variables stay on the stack for cache efficiency.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Text</strong>: read-only machine code; shared across forked children (copy-on-write)</li>
<li><strong>Data/BSS</strong>: global and static variables; lifetime = process lifetime</li>
<li><strong>Heap</strong>: grows upward via <code>malloc</code>/<code>new</code>; manual management</li>
<li><strong>Stack</strong>: grows downward; ~8 MB default limit; automatic cleanup</li>
<li>Virtual addresses are mapped to physical RAM via page tables (see next topic)</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;iostream&gt;

int global_init = 42;        // .data section
int global_bss;              // .bss (zero-initialized)

void stack_example() {
    int local = 10;          // stack — fast, cache-friendly
    static int persistent = 0; // .data, survives across calls
    persistent++;
}

int main() {
    // heap allocation for large order book
    auto* book = new OrderBook[10000];  // heap

    std::cout &lt;&lt; "Text (main):  " &lt;&lt; (void*)main &lt;&lt; "\\n";
    std::cout &lt;&lt; "Data:          " &lt;&lt; &amp;global_init &lt;&lt; "\\n";
    std::cout &lt;&lt; "Heap:          " &lt;&lt; book &lt;&lt; "\\n";

    int stack_var = 0;
    std::cout &lt;&lt; "Stack:         " &lt;&lt; &amp;stack_var &lt;&lt; "\\n";

    delete[] book;
}</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Executable_and_Linkable_Format" target="_blank">Wikipedia — ELF Sections</a>
<a href="https://man7.org/linux/man-pages/man5/proc.5.html" target="_blank">proc(5) — /proc/pid/maps</a>
<a href="https://www.learncpp.com/cpp-tutorial/the-stack-and-the-heap/" target="_blank">LearnCpp — Stack and Heap</a>
</div>`
          },
          {
            name: "Virtual Memory Management",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Virtual memory gives each process the illusion of its own large, contiguous address space while the OS maps virtual pages to physical frames on demand. The Translation Lookaside Buffer (TLB) caches page table lookups for speed.</p>
<p>Page faults (soft faults load from disk; hard faults are expensive) and TLB misses add latency. HFT systems use huge pages (2 MB) to reduce TLB pressure on large working sets.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Page</strong>: typically 4 KB; <strong>huge page</strong>: 2 MB or 1 GB — fewer TLB entries needed</li>
<li><strong>Page table</strong>: multi-level tree mapping virtual → physical addresses</li>
<li><strong>TLB</strong>: hardware cache of recent translations; miss costs ~10–30 cycles</li>
<li><strong>Demand paging</strong>: pages allocated on first access (page fault)</li>
<li><strong>mmap</strong>: maps files or anonymous memory into virtual address space</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;sys/mman.h&gt;
#include &lt;unistd.h&gt;

// Allocate 2 MB huge page for order book (reduces TLB misses)
void* alloc_huge_page(size_t size) {
    void* ptr = mmap(nullptr, size,
        PROT_READ | PROT_WRITE,
        MAP_PRIVATE | MAP_ANONYMOUS | MAP_HUGETLB,
        -1, 0);
    if (ptr == MAP_FAILED) {
        // fallback to regular pages
        ptr = mmap(nullptr, size, PROT_READ | PROT_WRITE,
                   MAP_PRIVATE | MAP_ANONYMOUS, -1, 0);
    }
    return ptr;
}

// Check page size
long page_size = sysconf(_SC_PAGESIZE);       // 4096
long huge_size = sysconf(_SC_HUGE_PAGESIZE);  // 2097152

// View mappings: cat /proc/self/maps</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Virtual_memory" target="_blank">Wikipedia — Virtual Memory</a>
<a href="https://www.kernel.org/doc/html/latest/admin-guide/mm/hugetlbpage.html" target="_blank">Linux — Huge Pages</a>
<a href="https://man7.org/linux/man-pages/man2/mmap.2.html" target="_blank">mmap man page</a>
</div>`
          },
          {
            name: "Process Creation and Lifecycle",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Unix process creation follows the fork-exec pattern: <code>fork()</code> clones the parent process, then <code>exec()</code> replaces the child with a new program. The parent waits with <code>wait()</code> to reap zombie processes.</p>
<p>Trading infrastructure uses this for launching strategy processes, watchdog restarts, and process supervisors that isolate failures.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>fork()</code>: copy-on-write clone; child gets PID, parent gets child's PID as return</li>
<li><code>execve()</code>: replaces process image; never returns on success</li>
<li><strong>Zombie</strong>: child exited but parent hasn't called <code>wait()</code> — wastes PID</li>
<li><strong>Orphan</strong>: parent died; adopted by init (PID 1) which reaps it</li>
<li>Signals: <code>SIGCHLD</code> notifies parent of child exit; <code>SIGTERM</code>/<code>SIGKILL</code> for shutdown</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;unistd.h&gt;
#include &lt;sys/wait.h&gt;
#include &lt;cstdio&gt;

void launch_strategy(const char* config) {
    pid_t pid = fork();
    if (pid &lt; 0) { perror("fork"); return; }

    if (pid == 0) {
        // Child: replace with strategy binary
        execl("./strategy", "strategy", config, nullptr);
        perror("exec");  // only reached on failure
        _exit(1);
    }

    // Parent: wait for child or handle SIGCHLD asynchronously
    int status;
    waitpid(pid, &amp;status, 0);
    if (WIFEXITED(status))
        printf("Strategy exited with code %d\\n", WEXITSTATUS(status));
}</code></pre>
<div class="resources">
<a href="https://man7.org/linux/man-pages/man2/fork.2.html" target="_blank">fork man page</a>
<a href="https://man7.org/linux/man-pages/man3/exec.3.html" target="_blank">exec man page</a>
<a href="https://en.wikipedia.org/wiki/Fork%E2%80%93exec" target="_blank">Wikipedia — Fork-Exec</a>
</div>`
          },
          {
            name: "Kernel and OS Architecture",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>The operating system kernel manages hardware resources — CPU, memory, I/O — and provides services to user-space programs via system calls. Linux uses a monolithic kernel where drivers and core services run in kernel mode with full hardware access.</p>
<p>Every network packet, disk read, and timer in a trading system crosses the user/kernel boundary via syscalls — understanding this boundary is key to latency optimization.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Kernel mode</strong> (ring 0): privileged; <strong>user mode</strong> (ring 3): restricted</li>
<li><strong>Monolithic</strong> (Linux): all services in one binary; fast syscalls</li>
<li><strong>Microkernel</strong> (seL4): minimal kernel, services in user space; higher syscall cost</li>
<li><strong>System calls</strong>: <code>read</code>, <code>write</code>, <code>socket</code>, <code>mmap</code>, <code>sched_setaffinity</code></li>
<li><code>strace</code> traces syscalls; fewer syscalls = lower latency</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;unistd.h&gt;
#include &lt;fcntl.h&gt;
#include &lt;sys/socket.h&gt;

// Every I/O operation is a syscall (user → kernel transition)
void log_trade(const char* msg) {
    // write() syscall — ~100-500 ns overhead
    write(STDOUT_FILENO, msg, strlen(msg));
}

int create_feed_socket() {
    // socket() syscall — creates kernel socket struct
    int fd = socket(AF_INET, SOCK_DGRAM, 0);
    return fd;
}

// Trace syscalls: strace -c ./trader
// Shows: %time, calls, errors per syscall
// Goal in HFT: minimize syscall count in hot path</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Monolithic_kernel" target="_blank">Wikipedia — Monolithic Kernel</a>
<a href="https://man7.org/linux/man-pages/man2/syscalls.2.html" target="_blank">Linux Syscalls Overview</a>
<a href="https://man7.org/linux/man-pages/man1/strace.1.html" target="_blank">strace man page</a>
</div>`
          },
          {
            name: "Context Switching and System Calls",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>A context switch saves the current thread's CPU state (registers, stack pointer) and restores another's. System calls are a special kind of context switch into kernel mode. Both add latency — minimizing them is critical for HFT.</p>
<p>vDSO (virtual Dynamic Shared Object) maps certain syscalls (like <code>gettimeofday</code>, <code>clock_gettime</code>) into user space, avoiding the kernel trap entirely.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Context switch</strong>: ~1–10 μs depending on cache state; flushes hot cache lines</li>
<li><strong>Syscall overhead</strong>: ~100–500 ns for fast paths; more with data copying</li>
<li><strong>vDSO</strong>: kernel maps fast syscall stubs into every process's address space</li>
<li><code>clock_gettime(CLOCK_MONOTONIC_RAW)</code> uses vDSO — ~20 ns</li>
<li>Pin threads to cores to reduce migration-induced context switches</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;time.h&gt;
#include &lt;sched.h&gt;
#include &lt;pthread.h&gt;

// Fast timestamp via vDSO (no kernel trap)
uint64_t now_ns() {
    struct timespec ts;
    clock_gettime(CLOCK_MONOTONIC_RAW, &amp;ts);
    return ts.tv_sec * 1'000'000'000ULL + ts.tv_nsec;
}

// Pin thread to avoid context switch / migration
void pin_thread(int cpu) {
    cpu_set_t set;
    CPU_ZERO(&amp;set);
    CPU_SET(cpu, &amp;set);
    sched_setaffinity(0, sizeof(set), &amp;set);
}

// BAD: frequent sleep/yield causes context switches
// GOOD: busy-spin on dedicated core for sub-μs latency
while (!data_ready) {
    // _mm_pause();  // hint CPU during spin
}</code></pre>
<div class="resources">
<a href="https://man7.org/linux/man-pages/man7/vdso.7.html" target="_blank">vDSO man page</a>
<a href="https://en.wikipedia.org/wiki/Context_switch" target="_blank">Wikipedia — Context Switch</a>
<a href="https://man7.org/linux/man-pages/man2/sched_setaffinity.2.html" target="_blank">sched_setaffinity man page</a>
</div>`
          },
          {
            name: "Process Scheduling",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>The Linux scheduler decides which thread runs on which CPU core. The default Completely Fair Scheduler (CFS) balances CPU time proportionally. For HFT, real-time policies and CPU affinity override fair scheduling to guarantee low-latency execution.</p>
<p>Pinning critical threads to isolated cores (<code>isolcpus</code> kernel param) prevents the OS from scheduling other tasks there.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>CFS</strong>: proportional fair scheduling based on virtual runtime</li>
<li><strong>SCHED_FIFO</strong>/<strong>SCHED_RR</strong>: real-time, priority-based; preempt normal tasks</li>
<li><strong>CPU affinity</strong>: <code>sched_setaffinity()</code> restricts thread to specific cores</li>
<li><strong>isolcpus</strong>: boot param excluding cores from general scheduling</li>
<li>Priority inversion: low-priority task holds lock needed by high-priority task</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;sched.h&gt;
#include &lt;pthread.h&gt;
#include &lt;sys/mman.h&gt;

void setup_rt_thread(int cpu, int priority) {
    // Lock memory to prevent page faults in hot path
    mlockall(MCL_CURRENT | MCL_FUTURE);

    // Pin to dedicated core
    cpu_set_t cpuset;
    CPU_ZERO(&amp;cpuset);
    CPU_SET(cpu, &amp;cpuset);
    pthread_setaffinity_np(pthread_self(), sizeof(cpuset), &amp;cpuset);

    // Set real-time scheduling
    struct sched_param param;
    param.sched_priority = priority;  // 1-99 for SCHED_FIFO
    sched_setscheduler(0, SCHED_FIFO, &amp;param);
}

// Boot: isolcpus=2,3 nohz_full=2,3 rcu_nocbs=2,3
// Cores 2,3 dedicated to trading threads only</code></pre>
<div class="resources">
<a href="https://docs.kernel.org/scheduler/sched-design-CFS.html" target="_blank">Linux Kernel — CFS</a>
<a href="https://man7.org/linux/man-pages/man7/sched.7.html" target="_blank">sched man page</a>
<a href="https://www.kernel.org/doc/html/latest/core-api/cpu-hotplug.html" target="_blank">Linux — CPU Isolation</a>
</div>`
          },
          {
            name: "OS-Level Synchronization Primitives",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>When threads share data, synchronization prevents race conditions. The OS provides mutexes, semaphores, condition variables, and futexes (fast userspace mutex) as building blocks for thread-safe trading infrastructure.</p>
<p>In low-latency paths, prefer lock-free atomics over mutexes. Use mutexes only for cold paths or complex invariants.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Mutex</strong>: mutual exclusion; only one thread holds the lock</li>
<li><strong>Semaphore</strong>: counting lock; controls access to N resources</li>
<li><strong>Condition variable</strong>: block until a condition is signaled</li>
<li><strong>Futex</strong>: fast path in userspace (atomic CAS); kernel involved only on contention</li>
<li><code>pthread_mutex</code>, <code>std::mutex</code>, <code>std::condition_variable</code> in C++</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;mutex&gt;
#include &lt;condition_variable&gt;
#include &lt;queue&gt;

// Producer-consumer with condition variable
std::mutex mtx;
std::condition_variable cv;
std::queue&lt;Order&gt; order_queue;

void producer(const Order&amp; o) {
    {
        std::lock_guard&lt;std::mutex&gt; lock(mtx);
        order_queue.push(o);
    }
    cv.notify_one();
}

Order consumer() {
    std::unique_lock&lt;std::mutex&gt; lock(mtx);
    cv.wait(lock, []{ return !order_queue.empty(); });
    Order o = order_queue.front();
    order_queue.pop();
    return o;
}

// Hot path: prefer std::atomic over mutex
std::atomic&lt;uint64_t&gt; sequence{0};</code></pre>
<div class="resources">
<a href="https://man7.org/linux/man-pages/man2/futex.2.html" target="_blank">futex man page</a>
<a href="https://en.cppreference.com/w/cpp/thread/mutex" target="_blank">cppreference — mutex</a>
<a href="https://en.wikipedia.org/wiki/Futex" target="_blank">Wikipedia — Futex</a>
</div>`
          },
          {
            name: "Deadlocks, Starvation, and Livelocks",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Concurrency bugs can freeze trading systems silently. Deadlocks occur when threads circularly wait for locks. Starvation happens when a thread never gets resources. Livelocks is when threads keep retrying without making progress.</p>
<p>Priority inversion — where a low-priority thread blocks a high-priority one — caused the famous Mars Pathfinder bug and can halt order entry in production.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Coffman conditions</strong> (all four needed for deadlock): mutual exclusion, hold-and-wait, no preemption, circular wait</li>
<li><strong>Prevention</strong>: lock ordering, try-lock with timeout, lock-free designs</li>
<li><strong>Detection</strong>: resource allocation graphs; fix by killing/restarting threads</li>
<li><strong>Priority inversion</strong>: mitigated by priority inheritance mutexes</li>
<li><strong>Livelock</strong>: threads yield to each other endlessly — use randomized backoff</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;mutex&gt;

std::mutex mtx_a, mtx_b;

// DEADLOCK: thread1 locks A then B; thread2 locks B then A
void thread1() {
    std::lock_guard lock_a(mtx_a);
    std::lock_guard lock_b(mtx_b);  // may block forever
}

// FIX: always acquire locks in consistent global order
void safe_thread1() {
    std::lock(mtx_a, mtx_b);  // deadlock-free lock
    std::lock_guard lock_a(mtx_a, std::adopt_lock);
    std::lock_guard lock_b(mtx_b, std::adopt_lock);
}

// Priority inversion fix: priority inheritance
pthread_mutexattr_t attr;
pthread_mutexattr_setprotocol(&amp;attr, PTHREAD_PRIO_INHERIT);</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Deadlock" target="_blank">Wikipedia — Deadlock</a>
<a href="https://en.wikipedia.org/wiki/Priority_inversion" target="_blank">Wikipedia — Priority Inversion</a>
<a href="https://man7.org/linux/man-pages/man3/pthread_mutexattr_setprotocol.3.html" target="_blank">Priority Inheritance Mutex</a>
</div>`
          }
        ]
      },
      {
        id: "networks",
        name: "Networks",
        topics: [
          {
            name: "TCP/IP Model Overview",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>The TCP/IP model is the practical 4-layer framework that governs all network communication in trading systems. Unlike the theoretical 7-layer OSI model, TCP/IP maps directly to real protocols used by exchanges and brokers.</p>
<p>Data flows down the stack on send (application → transport → internet → link) and up on receive, with each layer adding its own header (encapsulation).</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Application</strong>: FIX, ITCH, OUCH, HTTP — trading protocols</li>
<li><strong>Transport</strong>: TCP (reliable) or UDP (fast) — port numbers</li>
<li><strong>Internet</strong>: IP addressing and routing — IPv4/IPv6</li>
<li><strong>Link</strong>: Ethernet frames, MAC addresses, switches</li>
<li>OSI has 7 layers; TCP/IP collapses session/presentation into application</li>
</ul>
<h4>Code Example</h4>
<pre><code>// Sending a FIX order traverses all layers:
//
// Application:  "35=D|55=AAPL|54=1|38=100|40=2|..."
// Transport:    TCP header + src/dst port (e.g., 5001)
// Internet:     IP header + src/dst IP (e.g., 10.0.1.5 → 10.0.2.1)
// Link:         Ethernet frame + src/dst MAC
//
// Latency at each layer (typical colo):
//   Application parsing:  1-5 μs
//   TCP/IP processing:    2-10 μs (kernel)
//   NIC transmission:     0.5-1 μs
//   Network transit:      50-500 μs (depends on distance)

// Capture packets: tcpdump -i eth0 port 5001 -w capture.pcap</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Internet_protocol_suite" target="_blank">Wikipedia — TCP/IP Model</a>
<a href="https://www.rfc-editor.org/rfc/rfc1122" target="_blank">RFC 1122 — Host Requirements</a>
<a href="https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/" target="_blank">Cloudflare — OSI vs TCP/IP</a>
</div>`
          },
          {
            name: "Network Access Layer",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>The network access (link) layer handles physical transmission of frames between devices on the same network segment. Ethernet dominates in data centers and colocation facilities where trading servers connect to exchange gateways via switches.</p>
<p>MAC addresses identify devices at Layer 2; ARP resolves IP addresses to MAC addresses for local delivery.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Ethernet frame</strong>: preamble + dst MAC + src MAC + EtherType + payload + CRC</li>
<li><strong>MAC address</strong>: 48-bit hardware identifier (e.g., <code>00:1A:2B:3C:4D:5E</code>)</li>
<li><strong>ARP</strong>: Address Resolution Protocol — IP → MAC mapping on local subnet</li>
<li><strong>MTU</strong>: Maximum Transmission Unit — 1500 bytes for standard Ethernet</li>
<li>Jumbo frames (9000 bytes) reduce overhead in colo networks</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;sys/ioctl.h&gt;
#include &lt;net/if.h&gt;
#include &lt;netinet/in.h&gt;
#include &lt;arpa/inet.h&gt;

// Get interface MAC address
void get_mac(const char* iface, uint8_t mac[6]) {
    int fd = socket(AF_INET, SOCK_DGRAM, 0);
    struct ifreq ifr;
    strncpy(ifr.ifr_name, iface, IFNAMSIZ);
    ioctl(fd, SIOCGIFHWADDR, &amp;ifr);
    memcpy(mac, ifr.ifr_hwaddr.sa_data, 6);
    close(fd);
}

// View ARP table: ip neigh show
// Static ARP for exchange gateway (avoid ARP lookup latency):
// arp -s 10.0.1.1 00:1A:2B:3C:4D:5E</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Ethernet_frame" target="_blank">Wikipedia — Ethernet Frame</a>
<a href="https://man7.org/linux/man-pages/man7/arp.7.html" target="_blank">ARP man page</a>
<a href="https://en.wikipedia.org/wiki/Maximum_transmission_unit" target="_blank">Wikipedia — MTU</a>
</div>`
          },
          {
            name: "Internet Layer",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>The internet layer handles logical addressing and routing across networks. IPv4 (32-bit addresses) still dominates in financial infrastructure, though IPv6 adoption is growing. Routing tables and CIDR subnetting determine how packets reach exchange matching engines.</p>
<p>Colocated trading servers typically sit on the same subnet as the exchange gateway, minimizing hops and routing latency.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>IPv4</strong>: 4 bytes (e.g., 10.0.1.5); <strong>IPv6</strong>: 16 bytes (e.g., 2001:db8::1)</li>
<li><strong>Subnetting/CIDR</strong>: 10.0.1.0/24 = 256 addresses; netmask defines network vs host bits</li>
<li><strong>Routing</strong>: routers forward packets based on destination IP and routing table</li>
<li><strong>ICMP</strong>: ping, traceroute — diagnostic (avoid in production hot paths)</li>
<li>Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;arpa/inet.h&gt;
#include &lt;netinet/in.h&gt;

// Parse and format IP addresses
in_addr_t parse_ip(const char* str) {
    return inet_addr(str);  // network byte order
}

// Bind UDP socket to specific interface/IP
void bind_to_ip(int sockfd, const char* ip, uint16_t port) {
    sockaddr_in addr{};
    addr.sin_family = AF_INET;
    addr.sin_port = htons(port);
    inet_pton(AF_INET, ip, &amp;addr.sin_addr);
    bind(sockfd, (sockaddr*)&amp;addr, sizeof(addr));
}

// Check routing: ip route get 10.0.2.1
// Colo setup: direct L2 adjacency, no router hops</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/IPv4" target="_blank">Wikipedia — IPv4</a>
<a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing" target="_blank">Wikipedia — CIDR</a>
<a href="https://www.rfc-editor.org/rfc/rfc791" target="_blank">RFC 791 — IPv4</a>
</div>`
          },
          {
            name: "Transport Layer",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>The transport layer provides end-to-end communication between applications using port numbers for multiplexing. TCP offers reliable, ordered delivery; UDP offers connectionless, best-effort delivery with lower latency — the default choice for market data feeds.</p>
<p>Trading order entry typically uses TCP (reliability); market data multicast uses UDP (speed).</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>TCP</strong>: connection-oriented, reliable, ordered, flow-controlled — higher latency</li>
<li><strong>UDP</strong>: connectionless, no guarantees, no handshake — lowest latency</li>
<li><strong>Port</strong>: 16-bit identifier (0–65535); well-known ports 0–1023</li>
<li><strong>Multiplexing</strong>: multiple sockets on same IP via different ports</li>
<li>Ephemeral ports (32768–60999) used for outbound connections</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;sys/socket.h&gt;
#include &lt;netinet/in.h&gt;

// Create TCP socket for order entry
int tcp_sock = socket(AF_INET, SOCK_STREAM, 0);

// Create UDP socket for market data
int udp_sock = socket(AF_INET, SOCK_DGRAM, 0);

// Set UDP receive buffer (important for bursty feeds)
int buf_size = 64 * 1024 * 1024;  // 64 MB
setsockopt(udp_sock, SOL_SOCKET, SO_RCVBUF,
           &amp;buf_size, sizeof(buf_size));

// Typical port assignments in trading:
// TCP 5001 — FIX order entry
// UDP 12345 — multicast market data (exchange-specific)</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Transport_layer" target="_blank">Wikipedia — Transport Layer</a>
<a href="https://www.rfc-editor.org/rfc/rfc793" target="_blank">RFC 793 — TCP</a>
<a href="https://www.rfc-editor.org/rfc/rfc768" target="_blank">RFC 768 — UDP</a>
</div>`
          },
          {
            name: "UDP Protocol",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>UDP is the protocol of choice for market data distribution in quantitative finance. Exchanges multicast order book updates via UDP because it eliminates connection setup, retransmission, and ordering overhead — shaving microseconds off delivery time.</p>
<p>The trade-off is packet loss: trading systems must handle gaps via sequence numbers and snapshot recovery mechanisms.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Datagram</strong>: self-contained unit with src/dst port, length, checksum, payload</li>
<li><strong>Connectionless</strong>: no handshake; send and forget</li>
<li><strong>Multicast</strong>: one sender, many receivers (IGMP for group membership)</li>
<li><strong>Sequence numbers</strong>: detect gaps; request retransmit via TCP side channel</li>
<li>Kernel bypass (DPDK, AF_XDP) avoids UDP stack overhead for lowest latency</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;sys/socket.h&gt;
#include &lt;netinet/in.h&gt;
#include &lt;arpa/inet.h&gt;

// Join multicast group for exchange feed
void join_multicast(int sock, const char* group, const char* iface) {
    ip_mreq mreq{};
    mreq.imr_multiaddr.s_addr = inet_addr(group);  // e.g., 239.1.1.1
    mreq.imr_interface.s_addr = inet_addr(iface);
    setsockopt(sock, IPPROTO_IP, IP_ADD_MEMBERSHIP,
               &amp;mreq, sizeof(mreq));
}

// Receive market data datagram
void recv_feed(int sock) {
    char buf[2048];
    sockaddr_in src{};
    socklen_t slen = sizeof(src);
    ssize_t n = recvfrom(sock, buf, sizeof(buf), 0,
                         (sockaddr*)&amp;src, &amp;slen);
    // Parse sequence number from buf[0..3]
    uint32_t seq = read_be32((uint8_t*)buf);
}</code></pre>
<div class="resources">
<a href="https://www.rfc-editor.org/rfc/rfc768" target="_blank">RFC 768 — UDP</a>
<a href="https://www.rfc-editor.org/rfc/rfc1112" target="_blank">RFC 1112 — IP Multicast</a>
<a href="https://en.wikipedia.org/wiki/User_Datagram_Protocol" target="_blank">Wikipedia — UDP</a>
</div>`
          },
          {
            name: "TCP Protocol",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>TCP provides reliable, ordered byte-stream delivery — essential for order entry where every message must arrive exactly once and in order. The 3-way handshake, sliding window flow control, and congestion control add latency but guarantee delivery.</p>
<p>HFT engineers tune TCP settings (TCP_NODELAY, buffer sizes) and understand Nagle's algorithm to minimize order submission latency.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>3-way handshake</strong>: SYN → SYN-ACK → ACK before data transfer</li>
<li><strong>Flow control</strong>: receive window prevents overwhelming receiver</li>
<li><strong>Congestion control</strong>: slow start, congestion avoidance — affects WAN links</li>
<li><strong>TCP_NODELAY</strong>: disables Nagle's algorithm — send immediately (critical for orders)</li>
<li><strong>Keep-alive</strong>: detect dead connections; tune for exchange session management</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;sys/socket.h&gt;
#include &lt;netinet/tcp.h&gt;
#include &lt;netinet/in.h&gt;

int connect_to_exchange(const char* ip, uint16_t port) {
    int sock = socket(AF_INET, SOCK_STREAM, 0);

    // CRITICAL: disable Nagle's algorithm for low-latency orders
    int flag = 1;
    setsockopt(sock, IPPROTO_TCP, TCP_NODELAY, &amp;flag, sizeof(flag));

    // Large send buffer for burst order submission
    int sndbuf = 4 * 1024 * 1024;
    setsockopt(sock, SOL_SOCKET, SO_SNDBUF, &amp;sndbuf, sizeof(sndbuf));

    sockaddr_in addr{};
    addr.sin_family = AF_INET;
    addr.sin_port = htons(port);
    inet_pton(AF_INET, ip, &amp;addr.sin_addr);

    connect(sock, (sockaddr*)&amp;addr, sizeof(addr));
    return sock;
}

// Send order: write(sock, fix_msg, len);  // single syscall</code></pre>
<div class="resources">
<a href="https://www.rfc-editor.org/rfc/rfc793" target="_blank">RFC 793 — TCP Specification</a>
<a href="https://en.wikipedia.org/wiki/Nagle%27s_algorithm" target="_blank">Wikipedia — Nagle's Algorithm</a>
<a href="https://man7.org/linux/man-pages/man7/tcp.7.html" target="_blank">tcp(7) man page</a>
</div>`
          }
        ]
      },
      {
        id: "ipc",
        name: "IPC",
        topics: [
          {
            name: "TCP/UDP System Calls",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Socket system calls are the POSIX API for network programming in trading systems. Creating, binding, connecting, and reading/writing sockets are the fundamental operations underlying all exchange connectivity.</p>
<p>Each syscall crosses the user/kernel boundary. Batch operations and pre-established connections minimize syscall overhead in hot paths.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>socket()</code> — create endpoint; <code>bind()</code> — assign local address/port</li>
<li><code>listen()</code> + <code>accept()</code> — server-side connection acceptance (TCP)</li>
<li><code>connect()</code> — client-side connection establishment (TCP)</li>
<li><code>send()</code>/<code>recv()</code> — TCP; <code>sendto()</code>/<code>recvfrom()</code> — UDP</li>
<li><code>setsockopt()</code> — configure TCP_NODELAY, buffer sizes, reuse addr</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;sys/socket.h&gt;
#include &lt;netinet/in.h&gt;
#include &lt;unistd.h&gt;

// UDP multicast receiver setup
int setup_mcast_receiver(uint16_t port) {
    int sock = socket(AF_INET, SOCK_DGRAM, 0);

    int reuse = 1;
    setsockopt(sock, SOL_SOCKET, SO_REUSEADDR, &amp;reuse, sizeof(reuse));

    sockaddr_in addr{};
    addr.sin_family = AF_INET;
    addr.sin_port = htons(port);
    addr.sin_addr.s_addr = INADDR_ANY;
    bind(sock, (sockaddr*)&amp;addr, sizeof(addr));
    return sock;
}

// TCP order sender
ssize_t send_order(int sock, const char* msg, size_t len) {
    return send(sock, msg, len, MSG_NOSIGNAL);
}

// Non-blocking check: fcntl(sock, F_SETFL, O_NONBLOCK)</code></pre>
<div class="resources">
<a href="https://man7.org/linux/man-pages/man2/socket.2.html" target="_blank">socket man page</a>
<a href="https://man7.org/linux/man-pages/man2/send.2.html" target="_blank">send/recv man page</a>
<a href="https://beej.us/guide/bgnet/" target="_blank">Beej's Guide to Network Programming</a>
</div>`
          },
          {
            name: "Pipes and Message Queues",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Pipes and message queues enable inter-process communication on the same machine. Anonymous pipes connect parent-child processes; named pipes (FIFOs) connect unrelated processes. POSIX message queues add structured message boundaries.</p>
<p>In trading, pipes connect strategy processes to risk monitors and logging services. <code>select()</code>/<code>poll()</code>/<code>epoll()</code> multiplex I/O across multiple file descriptors.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Anonymous pipe</strong>: <code>pipe()</code> — unidirectional, parent-child only</li>
<li><strong>Named pipe (FIFO)</strong>: <code>mkfifo()</code> — filesystem-visible, any process</li>
<li><strong>POSIX MQ</strong>: <code>mq_open()</code>/<code>mq_send()</code> — structured messages with priorities</li>
<li><code>select()</code>/<code>poll()</code>/<code>epoll()</code> — wait for I/O readiness on multiple FDs</li>
<li>Pipes are byte-stream (no message boundaries); MQs preserve message boundaries</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;unistd.h&gt;
#include &lt;fcntl.h&gt;
#include &lt;sys/epoll.h&gt;
#include &lt;mqueue.h&gt;

// Named pipe for strategy → risk engine
void setup_fifo() {
    mkfifo("/tmp/risk_feed", 0666);
    int fd = open("/tmp/risk_feed", O_WRONLY | O_NONBLOCK);
    write(fd, "ORDER_REJECT", 12);
}

// epoll: monitor multiple IPC channels efficiently
int epfd = epoll_create1(0);
epoll_event ev{.events = EPOLLIN, .data.fd = pipe_fd};
epoll_ctl(epfd, EPOLL_CTL_ADD, pipe_fd, &amp;ev);

epoll_event events[16];
int n = epoll_wait(epfd, events, 16, -1);  // block until ready</code></pre>
<div class="resources">
<a href="https://man7.org/linux/man-pages/man2/pipe.2.html" target="_blank">pipe man page</a>
<a href="https://man7.org/linux/man-pages/man3/mq_open.3.html" target="_blank">POSIX Message Queues</a>
<a href="https://man7.org/linux/man-pages/man7/epoll.7.html" target="_blank">epoll man page</a>
</div>`
          },
          {
            name: "Memory-Mapped Files (mmap)",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p><code>mmap()</code> maps a file or anonymous memory region directly into a process's virtual address space. Reads and writes become memory accesses — no <code>read()</code>/<code>write()</code> syscalls. This is the foundation for shared memory IPC and persistent data structures.</p>
<p>HFT systems use mmap for shared order state between processes, persistent configuration, and memory-mapped ring buffers.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>MAP_SHARED</code> — changes visible to other processes; <code>MAP_PRIVATE</code> — copy-on-write</li>
<li><strong>File-backed</strong>: maps disk file; <strong>anonymous</strong>: <code>MAP_ANONYMOUS</code> — no file</li>
<li><code>munmap()</code> releases mapping; <code>msync()</code> flushes to disk</li>
<li><code>MAP_POPULATE</code> prefaults pages; <code>MAP_HUGETLB</code> uses huge pages</li>
<li>Page fault on first access brings data into memory</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;sys/mman.h&gt;
#include &lt;fcntl.h&gt;
#include &lt;unistd.h&gt;

struct SharedBook {
    int64_t best_bid;
    int64_t best_ask;
    int32_t bid_qty;
    int32_t ask_qty;
};

SharedBook* create_shared_book() {
    int fd = open("/dev/shm/orderbook", O_RDWR | O_CREAT, 0666);
    ftruncate(fd, sizeof(SharedBook));

    auto* book = (SharedBook*)mmap(nullptr, sizeof(SharedBook),
        PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);

    close(fd);  // mapping persists after fd close
    return book;
}

// Writer process updates directly:
// book-&gt;best_bid = 15025;
// Reader sees update instantly (no syscall)</code></pre>
<div class="resources">
<a href="https://man7.org/linux/man-pages/man2/mmap.2.html" target="_blank">mmap man page</a>
<a href="https://en.wikipedia.org/wiki/Mmap" target="_blank">Wikipedia — mmap</a>
<a href="https://www.kernel.org/doc/html/latest/filesystems/tmpfs.html" target="_blank">Linux — tmpfs (/dev/shm)</a>
</div>`
          },
          {
            name: "POSIX Shared Memory",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>POSIX shared memory (<code>shm_open</code>) provides named shared memory objects backed by tmpfs, typically mounted at <code>/dev/shm</code>. Multiple processes map the same object for zero-copy data sharing — the fastest IPC mechanism for co-located trading components.</p>
<p>Unlike pipes or sockets, shared memory requires explicit synchronization (atomics, mutexes, or lock-free structures) since there are no kernel-enforced message boundaries.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>shm_open()</code> — create/open named shared memory object</li>
<li><code>ftruncate()</code> — set size; <code>mmap()</code> — map into address space</li>
<li><code>shm_unlink()</code> — remove name (like <code>unlink()</code> for files)</li>
<li>Objects live in <code>/dev/shm</code> (tmpfs — RAM-backed, not disk)</li>
<li>Combine with lock-free ring buffers for SPSC/MPMC queues</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;sys/mman.h&gt;
#include &lt;fcntl.h&gt;
#include &lt;unistd.h&gt;
#include &lt;atomic&gt;

struct ShmQueue {
    static constexpr int CAP = 4096;
    std::atomic&lt;uint32_t&gt; head{0};
    std::atomic&lt;uint32_t&gt; tail{0};
    Order slots[CAP];
};

ShmQueue* open_shm_queue(const char* name) {
    int fd = shm_open(name, O_CREAT | O_RDWR, 0666);
    ftruncate(fd, sizeof(ShmQueue));
    auto* q = (ShmQueue*)mmap(nullptr, sizeof(ShmQueue),
        PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);
    close(fd);
    return q;
}

// Cleanup: shm_unlink("/my_queue");</code></pre>
<div class="resources">
<a href="https://man7.org/linux/man-pages/man3/shm_open.3.html" target="_blank">shm_open man page</a>
<a href="https://man7.org/linux/man-pages/man7/shm_overview.7.html" target="_blank">Shared Memory Overview</a>
<a href="https://en.wikipedia.org/wiki/Shared_memory" target="_blank">Wikipedia — Shared Memory</a>
</div>`
          },
          {
            name: "IPC Trade-offs and Performance",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Choosing the right IPC mechanism depends on latency, throughput, and coupling requirements. Shared memory is fastest (~50 ns); pipes and sockets add kernel copying overhead (~1–5 μs). TCP across the network adds 50–500 μs.</p>
<p>HFT architectures use shared memory for intra-server communication and UDP/TCP only for exchange-facing network I/O.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Shared memory</strong>: ~50–100 ns; requires explicit sync; same machine only</li>
<li><strong>Pipes/FIFOs</strong>: ~1–2 μs; kernel copies data; byte-stream</li>
<li><strong>Unix domain sockets</strong>: ~2–5 μs; structured; still kernel-mediated</li>
<li><strong>TCP localhost</strong>: ~10–30 μs; loopback still goes through full TCP stack</li>
<li><strong>TCP network</strong>: 50–500+ μs; adds physical network latency</li>
</ul>
<h4>Code Example</h4>
<pre><code>// Latency ranking for 64-byte message (same machine):
//
// 1. Shared memory (atomic write):     ~50 ns
// 2. mmap ring buffer (lock-free):     ~80 ns
// 3. Unix domain socket (DGRAM):       ~2 μs
// 4. Pipe/FIFO:                        ~3 μs
// 5. TCP localhost:                    ~15 μs
// 6. TCP over network (colo):          ~50-200 μs
//
// Decision matrix:
// Strategy ↔ Risk (same box):    shared memory
// Strategy ↔ Logger (same box):  pipe or async queue
// Strategy ↔ Exchange:           UDP (data) / TCP (orders)
// Strategy ↔ Remote risk:        TCP with binary protocol

// Benchmark: measure with clock_gettime(CLOCK_MONOTONIC_RAW)</code></pre>
<div class="resources">
<a href="https://www.kernel.org/doc/html/latest/filesystems/locks.html" target="_blank">Linux IPC Overview</a>
<a href="https://man7.org/linux/man-pages/man7/unix.7.html" target="_blank">Unix Domain Sockets</a>
<a href="https://en.wikipedia.org/wiki/Inter-process_communication" target="_blank">Wikipedia — IPC</a>
</div>`
          },
          {
            name: "Zero-Copy Techniques",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>Zero-copy techniques eliminate redundant data copies between user space, kernel buffers, and the network card. Standard socket I/O copies data 2–4 times; zero-copy reduces this to zero or one copy — critical for high-throughput market data distribution.</p>
<p>Linux provides <code>sendfile()</code>, <code>splice()</code>, and <code>vmsplice()</code> for file-to-socket and pipe-to-socket transfers without userspace buffers.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>sendfile()</strong>: kernel copies directly from file descriptor to socket</li>
<li><strong>splice()</strong>: moves data between FDs via kernel pipe buffer (no userspace)</li>
<li><strong>vmsplice()</strong>: maps userspace memory into kernel pipe buffer</li>
<li><strong>MSG_ZEROCOPY</strong>: NIC DMAs directly from userspace (completion notification via error queue)</li>
<li>Each eliminated copy saves ~1–5 μs for typical message sizes</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;sys/sendfile.h&gt;
#include &lt;fcntl.h&gt;

// sendfile: file → socket without userspace buffer
void send_log_file(int out_sock, const char* path) {
    int in_fd = open(path, O_RDONLY);
    off_t offset = 0;
    struct stat st;
    fstat(in_fd, &amp;st);
    sendfile(out_sock, in_fd, &amp;offset, st.st_size);
    close(in_fd);
}

// splice: pipe → socket (kernel-to-kernel)
void splice_pipe_to_socket(int pipe_rd, int sock) {
    splice(pipe_rd, nullptr, sock, nullptr, 65536, SPLICE_F_MOVE);
}

// MSG_ZEROCOPY for UDP send
// setsockopt(sock, SOL_SOCKET, SO_ZEROCOPY, &amp;one, sizeof(one));
// sendmsg(sock, &amp;msg, MSG_ZEROCOPY);</code></pre>
<div class="resources">
<a href="https://man7.org/linux/man-pages/man2/sendfile.2.html" target="_blank">sendfile man page</a>
<a href="https://man7.org/linux/man-pages/man2/splice.2.html" target="_blank">splice man page</a>
<a href="https://www.kernel.org/doc/html/latest/networking/msg_zerocopy.html" target="_blank">Kernel — MSG_ZEROCOPY</a>
</div>`
          },
          {
            name: "Lock-Free IPC Patterns",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>Lock-free IPC uses atomic operations on shared memory ring buffers to pass messages between processes without mutexes or kernel involvement. This achieves sub-microsecond latency — the standard pattern for strategy-to-execution communication in HFT.</p>
<p>SPSC (single-producer single-consumer) queues are simplest and fastest. MPMC designs require compare-and-swap loops and careful memory ordering.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Ring buffer</strong>: fixed-size circular array with head/tail indices</li>
<li><strong>SPSC</strong>: one writer, one reader — no CAS needed, just atomics</li>
<li><strong>MPMC</strong>: multiple writers/readers — CAS on head/tail, cache-line padding</li>
<li>Power-of-2 size enables bitmask indexing: <code>idx &amp; (CAP - 1)</code></li>
<li>Memory ordering: producer <code>release</code>, consumer <code>acquire</code></li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;atomic&gt;
#include &lt;cstdint&gt;

template&lt;typename T, int CAP&gt;
class SPSCQueue {
    static_assert((CAP &amp; (CAP - 1)) == 0);  // power of 2
    alignas(64) std::atomic&lt;uint32_t&gt; head_{0};
    alignas(64) std::atomic&lt;uint32_t&gt; tail_{0};
    T slots_[CAP];

public:
    bool push(const T&amp; item) {
        uint32_t tail = tail_.load(std::memory_order_relaxed);
        uint32_t next = (tail + 1) &amp; (CAP - 1);
        if (next == head_.load(std::memory_order_acquire))
            return false;  // full
        slots_[tail] = item;
        tail_.store(next, std::memory_order_release);
        return true;
    }

    bool pop(T&amp; item) {
        uint32_t head = head_.load(std::memory_order_relaxed);
        if (head == tail_.load(std::memory_order_acquire))
            return false;  // empty
        item = slots_[head];
        head_.store((head + 1) &amp; (CAP - 1), std::memory_order_release);
        return true;
    }
};</code></pre>
<div class="resources">
<a href="https://www.1024cores.net/home/lock-free-algorithms/queues/bounded-mpmc-queue" target="_blank">1024cores — MPMC Queue</a>
<a href="https://en.cppreference.com/w/cpp/atomic/memory_order" target="_blank">cppreference — Memory Order</a>
<a href="https://www.boost.org/doc/libs/release/doc/html/boost/lockfree/spsc_queue.html" target="_blank">Boost.Lockfree — SPSC Queue</a>
</div>`
          }
        ]
      },
      {
        id: "userspace",
        name: "Userspace\nNetworking",
        topics: [
          {
            name: "Zero-Copy Networking",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Standard network stacks copy packets between NIC, kernel buffers, and user space multiple times. Zero-copy networking eliminates these copies by mapping NIC memory directly into userspace or using kernel bypass techniques.</p>
<p>AF_XDP (Address Family eXpress Data Path) is Linux's modern zero-copy socket that allows userspace programs to receive packets directly from the NIC ring buffer.</p>
<h4>Key Concepts</h4>
<ul>
<li>Standard path: NIC → kernel skb → socket buffer → userspace (3+ copies)</li>
<li><strong>Zero-copy</strong>: NIC DMAs directly to userspace-registered memory</li>
<li><strong>AF_XDP</strong>: maps XDP frames to UMEM (userspace memory region)</li>
<li><strong>UMEM</strong>: pre-allocated frame buffers shared between kernel and userspace</li>
<li>Requires compatible NIC driver (i40e, ixgbe, mlx5) and kernel ≥ 5.4</li>
</ul>
<h4>Code Example</h4>
<pre><code>// AF_XDP zero-copy setup (simplified)
#include &lt;linux/if_xdp.h&gt;
#include &lt;bpf/xsk.h&gt;

struct xsk_umem_info {
    void* buffer;
    uint64_t size;       // e.g., 2 MB UMEM
    uint64_t chunk_size; // e.g., 4096 bytes per frame
};

// 1. Allocate UMEM region (huge pages preferred)
// 2. xsk_umem__create() — register UMEM with kernel
// 3. xsk_socket__create() — bind to NIC queue
// 4. Poll RX ring for incoming frames (no copy!)
// 5. Process packet in-place, return frame to fill ring

// Latency comparison (64-byte packet):
// Standard UDP recvfrom():  ~5-15 μs
// AF_XDP zero-copy:         ~1-3 μs</code></pre>
<div class="resources">
<a href="https://www.kernel.org/doc/html/latest/networking/af_xdp.html" target="_blank">Kernel — AF_XDP</a>
<a href="https://github.com/xdp-project/xdp-tutorial" target="_blank">XDP Tutorial</a>
<a href="https://www.iovisor.org/technology/xdp" target="_blank">IOVisor — XDP</a>
</div>`
          },
          {
            name: "Polling vs Interrupts",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Network cards traditionally use interrupts to notify the CPU of incoming packets. For HFT, interrupt latency (5–50 μs) is unacceptable. Polling — continuously checking the NIC ring buffer — trades CPU usage for deterministic sub-microsecond response.</p>
<p>Linux offers busy polling (<code>SO_BUSY_POLL</code>), NAPI (hybrid approach), and interrupt coalescing as tuning knobs.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Interrupt-driven</strong>: NIC signals CPU per packet/batch — CPU context switch overhead</li>
<li><strong>Polling</strong>: CPU spins checking NIC ring — zero interrupt latency, 100% CPU on core</li>
<li><strong>Interrupt coalescing</strong>: batch multiple packets per interrupt — reduces overhead</li>
<li><strong>NAPI</strong>: kernel polls under load, uses interrupts when idle</li>
<li><strong>SO_BUSY_POLL</strong>: userspace busy-polls socket — ~10 μs savings per packet</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;sys/socket.h&gt;
#include &lt;netinet/tcp.h&gt;

// Enable busy polling on socket (microseconds to poll)
void enable_busy_poll(int sock) {
    int busy_poll = 50;  // poll for 50 μs before blocking
    setsockopt(sock, SOL_SOCKET, SO_BUSY_POLL,
               &amp;busy_poll, sizeof(busy_poll));

    int busy_budget = 64;  // max packets per poll cycle
    setsockopt(sock, SOL_SOCKET, SO_BUSY_POLL_BUDGET,
               &amp;busy_budget, sizeof(busy_budget));
}

// Dedicated polling thread (HFT pattern)
void poll_nic_ring(NicRing* ring) {
    while (running) {
        int n = ring-&gt;poll();  // check HW ring buffer
        if (n &gt; 0) process_packets(ring, n);
        // no sleep — burns CPU for lowest latency
    }
}

// Tune NIC: ethtool -C eth0 rx-usecs 0  (disable coalescing)</code></pre>
<div class="resources">
<a href="https://man7.org/linux/man-pages/man7/socket.7.html" target="_blank">socket(7) — SO_BUSY_POLL</a>
<a href="https://www.kernel.org/doc/html/latest/networking/napi.html" target="_blank">Kernel — NAPI</a>
<a href="https://en.wikipedia.org/wiki/Interrupt_coalescing" target="_blank">Wikipedia — Interrupt Coalescing</a>
</div>`
          },
          {
            name: "Kernel Bypass Techniques: DPDK and io_uring",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>Kernel bypass moves network I/O entirely out of the kernel, giving userspace direct NIC access. DPDK (Data Plane Development Kit) polls NIC rings in userspace; io_uring provides async I/O with minimal syscall overhead for both network and disk.</p>
<p>Major HFT firms and vendors (Solarflare/Mellanox OpenOnload) use kernel bypass to achieve sub-microsecond network latency.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>DPDK</strong>: maps NIC BAR, polls RX/TX rings in userspace; needs dedicated cores</li>
<li><strong>io_uring</strong>: shared submission/completion rings; batch syscalls; kernel ≥ 5.1</li>
<li><strong>OpenOnload</strong>: user-level TCP/UDP stack on Solarflare/Mellanox NICs</li>
<li>DPDK requires huge pages, UIO/VFIO driver binding, CPU isolation</li>
<li>io_uring less invasive; good for async file I/O and moderate network perf</li>
</ul>
<h4>Code Example</h4>
<pre><code>// DPDK packet receive (simplified)
#include &lt;rte_eal.h&gt;
#include &lt;rte_ethdev.h&gt;

int main(int argc, char** argv) {
    rte_eal_init(argc, argv);
    rte_eth_dev_configure(port_id, 1, 1, &amp;port_conf);
    rte_eth_rx_queue_setup(port_id, 0, 512, ...);
    rte_eth_dev_start(port_id);

    while (running) {
        rte_mbuf* pkts[32];
        uint16_t n = rte_eth_rx_burst(port_id, 0, pkts, 32);
        for (int i = 0; i &lt; n; ++i)
            process_packet(rte_pktmbuf_mtod(pkts[i], uint8_t*));
    }
}

// io_uring async recv
// io_uring_queue_init(&amp;ring, 256, 0);
// io_uring_prep_recv(sqe, sockfd, buf, len, 0);
// io_uring_submit(&amp;ring);</code></pre>
<div class="resources">
<a href="https://www.dpdk.org/" target="_blank">DPDK Project</a>
<a href="https://kernel.dk/io_uring.pdf" target="_blank">io_uring Design Paper</a>
<a href="https://www.xilinx.com/products/design-tools/open-onload.html" target="_blank">AMD OpenOnload</a>
</div>`
          }
        ]
      },
      {
        id: "programming",
        name: "Programming\nPrinciples",
        topics: [
          {
            name: "Algorithmic Complexity",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Algorithmic complexity analysis predicts how runtime and memory scale with input size. In trading systems, choosing O(1) hash lookups over O(log n) tree searches or O(n) linear scans directly impacts order processing throughput.</p>
<p>Big O notation describes worst-case growth rate. Amortized analysis accounts for occasional expensive operations spread over many cheap ones (e.g., vector reallocation).</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>O(1)</strong>: constant — hash table lookup, array index</li>
<li><strong>O(log n)</strong>: logarithmic — binary search, balanced tree ops</li>
<li><strong>O(n)</strong>: linear — scan all orders, iterate book levels</li>
<li><strong>O(n log n)</strong>: sorting — std::sort for order prioritization</li>
<li><strong>Amortized O(1)</strong>: vector push_back — occasional O(n) resize</li>
</ul>
<h4>Code Example</h4>
<pre><code>// Order book price level lookup:
//
// O(1) — unordered_map&lt;int64_t, Level&gt;  (hash by price)
// O(log n) — std::map&lt;int64_t, Level&gt;   (red-black tree)
// O(n) — std::vector + linear scan        (avoid for large books)

#include &lt;unordered_map&gt;
#include &lt;map&gt;

// O(1) average lookup — preferred for HFT
std::unordered_map&lt;int64_t, int32_t&gt; bid_levels;

// O(log n) — acceptable if sorted iteration needed
std::map&lt;int64_t, int32_t&gt; ask_levels;

// Amortized analysis: vector growth
// n pushes: total copy cost = n + n/2 + n/4 + ... ≈ 2n → O(1) amortized</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Big_O_notation" target="_blank">Wikipedia — Big O Notation</a>
<a href="https://en.wikipedia.org/wiki/Amortized_analysis" target="_blank">Wikipedia — Amortized Analysis</a>
<a href="https://www.bigocheatsheet.com/" target="_blank">Big-O Cheat Sheet</a>
</div>`
          },
          {
            name: "Compiler Optimizations",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Modern compilers transform source code into highly optimized machine code. Understanding optimization levels and common transformations helps HFT engineers write compiler-friendly code and verify optimizations with tools like Compiler Explorer.</p>
<p>Production trading binaries are typically built with <code>-O2</code> or <code>-O3 -march=native</code> for maximum performance, trading compile time for runtime speed.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>-O0</strong>: no optimization (debug); <strong>-O2</strong>: standard production; <strong>-O3</strong>: aggressive inlining/vectorization</li>
<li><strong>Inlining</strong>: replaces function call with body — eliminates call overhead</li>
<li><strong>Loop unrolling</strong>: replicates loop body to reduce branch overhead</li>
<li><strong>Dead code elimination</strong>: removes unreachable/unused code</li>
<li><strong>-march=native</strong>: use all CPU features (AVX2, etc.) of build machine</li>
</ul>
<h4>Code Example</h4>
<pre><code>// Compiler-friendly hot loop
void update_pnl(double* pnl, const double* prices,
                const int* qtys, int n) {
    double sum = 0.0;
    for (int i = 0; i &lt; n; ++i)
        sum += prices[i] * qtys[i];  // auto-vectorized at -O3
    *pnl = sum;
}

// Build flags for production HFT binary:
// g++ -std=c++20 -O3 -march=native -flto -fno-exceptions
//     -Wall -Wextra -DNDEBUG

// Verify on godbolt.org:
// -O3 auto-vectorizes loop to AVX2 instructions
// -O0 generates naive scalar loop with jumps

// Prevent unwanted optimization:
volatile int sink = result;  // or compiler barrier</code></pre>
<div class="resources">
<a href="https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html" target="_blank">GCC — Optimization Options</a>
<a href="https://godbolt.org/" target="_blank">Compiler Explorer</a>
<a href="https://clang.llvm.org/docs/UsersManual.html#cmdoption-o" target="_blank">Clang — Optimization Levels</a>
</div>`
          },
          {
            name: "Memory Management Fundamentals",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Memory management choices directly affect latency and determinism in trading systems. Stack allocation is instant; heap allocation via <code>malloc</code>/<code>new</code> introduces variable latency (allocator locks, fragmentation). HFT systems pre-allocate memory pools to avoid runtime allocation in hot paths.</p>
<p>Understanding allocators, fragmentation, and alignment is essential for predictable sub-microsecond performance.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Stack</strong>: automatic, LIFO, ~nanoseconds; limited size (~8 MB default)</li>
<li><strong>Heap</strong>: manual, variable latency; <code>malloc</code>/<code>free</code> or <code>new</code>/<code>delete</code></li>
<li><strong>Memory pool</strong>: pre-allocated fixed-size blocks; O(1) alloc/free, no fragmentation</li>
<li><strong>Fragmentation</strong>: external (scattered free blocks) and internal (over-allocation)</li>
<li><strong>Alignment</strong>: <code>alignas(64)</code> for cache lines; allocators respect alignment</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;cstdint&gt;
#include &lt;vector&gt;

// Memory pool for order objects (no malloc in hot path)
template&lt;typename T, int N&gt;
class ObjectPool {
    alignas(64) T storage_[N];
    bool used_[N]{};
    int free_list_[N];
    int free_top_ = N;

public:
    ObjectPool() {
        for (int i = 0; i &lt; N; ++i) free_list_[i] = N - 1 - i;
    }

    T* acquire() {
        if (free_top_ == 0) return nullptr;
        int idx = free_list_[--free_top_];
        used_[idx] = true;
        return &amp;storage_[idx];
    }

    void release(T* obj) {
        int idx = obj - storage_;
        used_[idx] = false;
        free_list_[free_top_++] = idx;
    }
};

// Pre-allocate at startup, never in hot path
ObjectPool&lt;Order, 10000&gt; order_pool;</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/memory/new/operator_new" target="_blank">cppreference — new/delete</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-dynamic-memory-allocation/" target="_blank">LearnCpp — Dynamic Memory</a>
<a href="https://en.wikipedia.org/wiki/Memory_pool" target="_blank">Wikipedia — Memory Pool</a>
</div>`
          },
          {
            name: "Garbage Collection Techniques",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Garbage collection (GC) automatically reclaims unused memory — used by Java, C#, Go, and Python. GC pauses (stop-the-world events) cause unpredictable latency spikes, making GC languages unsuitable for sub-millisecond trading hot paths.</p>
<p>C++ avoids GC entirely, using RAII and deterministic destruction. Understanding GC techniques explains why Java HFT shops use off-heap memory and object pooling.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Mark-and-sweep</strong>: trace reachable objects, free unreachable — causes pauses</li>
<li><strong>Generational GC</strong>: young gen collected frequently; old gen rarely — most objects die young</li>
<li><strong>Reference counting</strong>: deterministic but can't handle cycles (shared_ptr overhead)</li>
<li><strong>Stop-the-world</strong>: all threads paused during collection — 1–100+ ms pauses</li>
<li>C++ RAII: destructors run deterministically at scope exit — zero GC overhead</li>
</ul>
<h4>Code Example</h4>
<pre><code>// C++ RAII — deterministic, zero GC pauses
class OrderGuard {
    Order* order_;
public:
    OrderGuard(Order* o) : order_(o) {}
    ~OrderGuard() { cancel_if_pending(order_); }
};

void send_with_timeout(Order* o) {
    OrderGuard guard(o);  // auto-cancel on scope exit
    exchange-&gt;submit(o);
    // no GC pause can interrupt this path
}

// Java HFT workaround: off-heap ByteBuffer
// ByteBuffer buf = ByteBuffer.allocateDirect(1024);
// Avoids GC heap; manual memory management

// Python: avoid GC in hot path
// import gc; gc.disable()  # dangerous, use with caution
// Prefer numpy arrays (C-level memory) over Python objects</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Garbage_collection_(computer_science)" target="_blank">Wikipedia — Garbage Collection</a>
<a href="https://en.wikipedia.org/wiki/Tracing_garbage_collection" target="_blank">Wikipedia — Tracing GC</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-raii/" target="_blank">LearnCpp — RAII</a>
</div>`
          },
          {
            name: "Object-Oriented Design Principles",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>SOLID principles guide maintainable, extensible software design. In HFT, OOP is used for system architecture (strategy interfaces, exchange adapters) but hot paths avoid virtual dispatch and heap allocation in favor of templates and plain structs.</p>
<p>Composition over inheritance and policy-based design (templates) are preferred patterns for low-latency C++ trading systems.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>S</strong>ingle Responsibility — one class, one reason to change</li>
<li><strong>O</strong>pen/Closed — extend via interfaces, not modification</li>
<li><strong>L</strong>iskov Substitution — subtypes must be substitutable</li>
<li><strong>I</strong>nterface Segregation — small, focused interfaces</li>
<li><strong>D</strong>ependency Inversion — depend on abstractions, not concretions</li>
</ul>
<h4>Code Example</h4>
<pre><code>// HFT pattern: composition + templates (no virtual dispatch)
template&lt;typename ExchangeAdapter&gt;
class Strategy {
    ExchangeAdapter&amp; exchange_;
    OrderBook&amp; book_;
public:
    void on_tick(const Tick&amp; t) {
        book_.update(t);
        if (should_trade())
            exchange_.send_order(build_order());  // inlined, no vtable
    }
};

// Cold path: virtual interface for plugin architecture
class ExchangeInterface {
public:
    virtual bool send_order(const Order&amp;) = 0;
    virtual ~ExchangeInterface() = default;
};

// Hot path: CRTP avoids virtual call overhead
template&lt;typename Derived&gt;
class ExchangeBase {
public:
    bool send(const Order&amp; o) {
        return static_cast&lt;Derived*&gt;(this)-&gt;do_send(o);
    }
};</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/SOLID" target="_blank">Wikipedia — SOLID Principles</a>
<a href="https://refactoring.guru/design-patterns" target="_blank">Refactoring Guru — Design Patterns</a>
<a href="https://en.wikipedia.org/wiki/Curiously_recurring_template_pattern" target="_blank">Wikipedia — CRTP</a>
</div>`
          }
        ]
      }
    ],
    connections: [
      { from: "cpubasics", to: "cpuadvanced" },
      { from: "cpubasics", to: "os" },
      { from: "os", to: "networks" },
      { from: "networks", to: "ipc" },
      { from: "ipc", to: "userspace" },
      { from: "cpubasics", to: "programming" }
    ],
    layout: {
      cpubasics: { x: 10, y: 70 },
      cpuadvanced: { x: 25, y: 90 },
      os: { x: 28, y: 50 },
      networks: { x: 28, y: 18 },
      ipc: { x: 50, y: 35 },
      userspace: { x: 70, y: 35 },
      programming: { x: 50, y: 72 }
    }
  },

  cpp: {
    title: "Low Latency C++ roadmap",
    totalTopics: 44,
    modules: [
      {
        id: "cppfund",
        name: "C++ Fundamentals",
        topics: [
          {
            name: "Virtual Functions and Inheritance",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Virtual functions enable runtime polymorphism through a vtable (virtual function table) — each object carries a pointer to a table of function addresses. In HFT codebases, virtual dispatch is often avoided in hot paths because it prevents inlining and adds an indirect branch.</p>
<p>The <code>final</code> keyword on classes or methods disables further overriding and enables devirtualization optimizations. Prefer compile-time polymorphism (templates, CRTP) when latency is critical.</p>
<h4>Key Concepts</h4>
<ul>
<li>Each polymorphic class has a hidden vptr pointing to a vtable of virtual function addresses</li>
<li>Virtual dispatch costs one memory load + indirect jump — typically 2–5 ns but blocks inlining</li>
<li><code>override</code> catches signature mismatches; <code>final</code> stops further overriding</li>
<li>Non-virtual destructors in base classes cause undefined behavior when deleting derived objects</li>
<li>In trading engines, use virtual interfaces at boundaries, not inside per-tick loops</li>
</ul>
<h4>Code Example</h4>
<pre><code>struct Strategy {
    virtual ~Strategy() = default;
    virtual void on_tick(double price) = 0;  // vtable dispatch
};

struct Momentum final : Strategy {
    void on_tick(double price) override { /* ... */ }
};

// Avoid virtual in hot path — use std::variant or templates instead
template&lt;typename Handler&gt;
void process_ticks(Handler&amp; h, const double* prices, int n) {
    for (int i = 0; i &lt; n; ++i)
        h.on_tick(prices[i]);  // monomorphized, inlined
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/virtual" target="_blank">cppreference — Virtual Functions</a>
<a href="https://www.learncpp.com/cpp-tutorial/the-virtual-table/" target="_blank">LearnCpp — Virtual Table</a>
<a href="https://en.cppreference.com/w/cpp/language/final" target="_blank">cppreference — final specifier</a>
</div>`
          },
          {
            name: "L-values and R-values",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>C++ categorizes expressions by value category: lvalues have an identity and can appear on the left of assignment; rvalues are temporaries or values about to be destroyed. Understanding this distinction is the foundation of move semantics.</p>
<p>In low-latency systems, move semantics let you transfer ownership of large buffers (order messages, market data snapshots) without copying — critical when every microsecond counts.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>lvalue</strong> — named object with address (e.g., <code>Order&amp; o</code>)</li>
<li><strong>rvalue</strong> — temporary or literal (e.g., <code>return Order{}</code>)</li>
<li><strong>xvalue</strong> — expiring lvalue, result of <code>std::move()</code></li>
<li>Move constructors bind to rvalues; copy constructors bind to const lvalues</li>
<li><code>std::move</code> casts to rvalue — it does not move by itself</li>
</ul>
<h4>Code Example</h4>
<pre><code>struct OrderMsg {
    std::vector&lt;char&gt; payload;
    OrderMsg(std::vector&lt;char&gt;&amp;&amp; p) : payload(std::move(p)) {}
};

OrderMsg make_order() {
    std::vector&lt;char&gt; buf(1024, 'A');
    return OrderMsg(std::move(buf));  // move, not copy
}

void route(OrderMsg msg) { /* takes by value, moves from caller */ }

int main() {
    OrderMsg m = make_order();
    route(std::move(m));  // m is now empty; ownership transferred
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/value_category" target="_blank">cppreference — Value Categories</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-rvalue-references-and-move-semantics/" target="_blank">LearnCpp — Move Semantics</a>
<a href="https://en.cppreference.com/w/cpp/utility/move" target="_blank">cppreference — std::move</a>
</div>`
          },
          {
            name: "Copy-Move Elision",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Copy elision allows the compiler to omit copy/move operations even when copy constructors exist. Return Value Optimization (RVO) and Named RVO (NRVO) construct objects directly in their destination, eliminating temporaries.</p>
<p>C++17 made elision mandatory in certain cases (e.g., returning a prvalue), guaranteeing zero-copy returns. In HFT, rely on elision rather than explicit moves for return-by-value patterns.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>RVO</strong> — compiler constructs return value in caller's stack frame directly</li>
<li><strong>NRVO</strong> — same optimization for named local variables returned by value</li>
<li>C++17 mandatory elision: <code>return T{}</code> never invokes copy/move constructor</li>
<li>Do not return <code>std::move(local_var)</code> — it prevents NRVO</li>
<li>Elision applies even with non-movable types (e.g., <code>std::mutex</code>)</li>
</ul>
<h4>Code Example</h4>
<pre><code>struct Quote { double bid, ask; };

// RVO: no copy, no move — constructed in-place at call site
Quote fetch_quote() {
    return Quote{100.5, 100.6};
}

// NRVO: named local, still elided in practice
Quote make_quote(double b, double a) {
    Quote q{b, a};
    return q;  // NOT std::move(q) — that blocks NRVO
}

int main() {
    Quote q = fetch_quote();  // zero copies guaranteed (C++17)
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/copy_elision" target="_blank">cppreference — Copy Elision</a>
<a href="https://www.learncpp.com/cpp-tutorial/returning-stdmove-and-elision/" target="_blank">LearnCpp — Return Elision</a>
<a href="https://en.cppreference.com/w/cpp/language/return" target="_blank">cppreference — return statement</a>
</div>`
          },
          {
            name: "RAII",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Resource Acquisition Is Initialization (RAII) ties resource lifetime to object scope: acquire in the constructor, release in the destructor. This is the cornerstone of safe C++ — no manual cleanup, no leaks on exceptions.</p>
<p>In trading systems, RAII wraps file handles, socket connections, mutex locks, and memory buffers. Scope exit guarantees cleanup even on error paths — essential for 24/7 production code.</p>
<h4>Key Concepts</h4>
<ul>
<li>Constructor acquires resource; destructor releases it automatically at scope exit</li>
<li>Stack unwinding calls destructors on exceptions — unlike manual <code>free()</code>/<code>close()</code></li>
<li><code>std::lock_guard</code>, <code>std::unique_ptr</code>, and file streams are all RAII wrappers</li>
<li>Never use <code>new</code>/<code>delete</code> directly in production — wrap in smart pointers</li>
<li>RAII objects should be non-copyable or move-only when they own unique resources</li>
</ul>
<h4>Code Example</h4>
<pre><code>class ScopedTimer {
    std::chrono::steady_clock::time_point start_;
    const char* label_;
public:
    ScopedTimer(const char* label) : start_(std::chrono::steady_clock::now()), label_(label) {}
    ~ScopedTimer() {
        auto us = std::chrono::duration_cast&lt;std::chrono::microseconds&gt;(
            std::chrono::steady_clock::now() - start_).count();
        // log latency for label_
    }
};

void process_order() {
    ScopedTimer t{"process_order"};  // starts timer
    // ... work ...
}  // destructor logs elapsed time — guaranteed even on throw</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/raii" target="_blank">cppreference — RAII</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-raii/" target="_blank">LearnCpp — RAII</a>
<a href="https://isocpp.org/wiki/faq/dtors#dtors-order" target="_blank">isocpp.org — Destructor Order</a>
</div>`
          },
          {
            name: "Smart Pointers",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Smart pointers are RAII wrappers that manage heap memory automatically. <code>unique_ptr</code> provides exclusive ownership; <code>shared_ptr</code> uses reference counting for shared ownership; <code>weak_ptr</code> breaks cycles without extending lifetime.</p>
<p>In HFT, prefer <code>unique_ptr</code> for single-owner resources (order state, buffers). Use <code>shared_ptr</code> sparingly — atomic ref-counting adds overhead unsuitable for hot paths.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>std::unique_ptr&lt;T&gt;</code> — move-only, zero overhead vs raw pointer</li>
<li><code>std::shared_ptr&lt;T&gt;</code> — thread-safe ref count (control block allocation)</li>
<li><code>std::weak_ptr&lt;T&gt;</code> — non-owning observer; <code>lock()</code> upgrades to shared_ptr</li>
<li><code>std::make_unique</code> / <code>std::make_shared</code> — single allocation, exception-safe</li>
<li>Never mix <code>shared_ptr</code> from different control blocks for the same raw pointer</li>
</ul>
<h4>Code Example</h4>
<pre><code>struct OrderBook { void match() {} };

class Engine {
    std::unique_ptr&lt;OrderBook&gt; book_;  // exclusive ownership
public:
    Engine() : book_(std::make_unique&lt;OrderBook&gt;()) {}
    void run() { book_-&gt;match(); }
};

// shared_ptr for config shared across threads (cold path only)
auto config = std::make_shared&lt;Config&gt;();
std::weak_ptr&lt;Config&gt; weak = config;
if (auto cfg = weak.lock()) { /* use cfg */ }</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/memory/unique_ptr" target="_blank">cppreference — unique_ptr</a>
<a href="https://en.cppreference.com/w/cpp/memory/shared_ptr" target="_blank">cppreference — shared_ptr</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-smart-pointers/" target="_blank">LearnCpp — Smart Pointers</a>
</div>`
          },
          {
            name: "Rule of Five",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>The Rule of Five states: if you define any of destructor, copy constructor, copy assignment, move constructor, or move assignment, you likely need all five (or explicitly delete them). This ensures correct resource management when a class owns resources.</p>
<p>Trading data structures wrapping sockets, file mappings, or pooled memory must follow this rule. Alternatively, use the Rule of Zero — let member smart pointers handle everything.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>Rule of Five</strong> — define or delete all five special member functions</li>
<li><strong>Rule of Zero</strong> — use RAII members; compiler-generated defaults suffice</li>
<li>Copy operations deep-copy owned resources; move operations transfer ownership</li>
<li>Self-assignment check needed in copy assignment: <code>if (this == &amp;other) return *this;</code></li>
<li><code>= delete</code> on copy/move prevents accidental copies of unique resources</li>
</ul>
<h4>Code Example</h4>
<pre><code>class Buffer {
    char* data_;
    size_t size_;
public:
    explicit Buffer(size_t n) : data_(new char[n]), size_(n) {}
    ~Buffer() { delete[] data_; }

    Buffer(const Buffer&amp; o) : data_(new char[o.size_]), size_(o.size_) {
        std::memcpy(data_, o.data_, size_);
    }
    Buffer&amp; operator=(const Buffer&amp; o) {
        if (this == &amp;o) return *this;
        delete[] data_;
        data_ = new char[o.size_]; size_ = o.size_;
        std::memcpy(data_, o.data_, size_);
        return *this;
    }
    Buffer(Buffer&amp;&amp; o) noexcept : data_(o.data_), size_(o.size_) { o.data_ = nullptr; }
    Buffer&amp; operator=(Buffer&amp;&amp; o) noexcept {
        delete[] data_; data_ = o.data_; size_ = o.size_;
        o.data_ = nullptr; return *this;
    }
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/rule_of_three" target="_blank">cppreference — Rule of Three/Five/Zero</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-the-copy-constructor/" target="_blank">LearnCpp — Copy Constructor</a>
<a href="https://en.cppreference.com/w/cpp/language/move_constructor" target="_blank">cppreference — Move Constructor</a>
</div>`
          }
        ]
      },
      {
        id: "multithreading",
        name: "Multithreading",
        topics: [
          {
            name: "Launching Threads",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>C++11 introduced <code>std::thread</code> for portable thread creation. Threads must be either <code>join()</code>ed (wait for completion) or <code>detach()</code>ed (run independently). C++20's <code>std::jthread</code> auto-joins on destruction, preventing dangling thread bugs.</p>
<p>HFT systems pin threads to cores, set real-time priorities, and separate hot-path threads (market data, order entry) from cold-path threads (logging, monitoring).</p>
<h4>Key Concepts</h4>
<ul>
<li><code>std::thread t(func, args...)</code> — launches a new OS thread</li>
<li><code>join()</code> blocks until thread finishes; <code>detach()</code> lets it run independently</li>
<li>Destroying a <code>std::thread</code> without join/detach calls <code>std::terminate</code></li>
<li><code>std::jthread</code> (C++20) — RAII thread with auto-join and stop token support</li>
<li>Pass callables by value or use lambdas to avoid dangling references</li>
</ul>
<h4>Code Example</h4>
<pre><code>#include &lt;thread&gt;
#include &lt;vector&gt;

void market_data_loop(int core_id) {
    // pin to core, process ticks...
}

int main() {
    std::vector&lt;std::jthread&gt; threads;
    for (int i = 0; i &lt; 4; ++i) {
        threads.emplace_back(market_data_loop, i);
    }
    // jthreads auto-join on destruction
    return 0;
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/thread/thread" target="_blank">cppreference — std::thread</a>
<a href="https://en.cppreference.com/w/cpp/thread/jthread" target="_blank">cppreference — std::jthread</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-threads/" target="_blank">LearnCpp — Threads</a>
</div>`
          },
          {
            name: "Race Conditions & Mutexes",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>A data race occurs when two threads access the same memory location concurrently, at least one is a write, and neither uses synchronization. Data races cause undefined behavior — silent corruption in production order books.</p>
<p><code>std::mutex</code> provides exclusive access. Always pair with RAII locks: <code>lock_guard</code> for simple scopes, <code>scoped_lock</code> for locking multiple mutexes deadlock-free.</p>
<h4>Key Concepts</h4>
<ul>
<li>Data race = UB; use mutex, atomics, or confine data to one thread</li>
<li><code>std::lock_guard&lt;mutex&gt;</code> — locks on construction, unlocks on destruction</li>
<li><code>std::scoped_lock(m1, m2)</code> — acquires multiple locks without deadlock</li>
<li>Keep critical sections tiny — never I/O or allocation in locked regions</li>
<li>Prefer lock-free or SPSC queues over mutexes in sub-microsecond paths</li>
</ul>
<h4>Code Example</h4>
<pre><code>std::mutex book_mutex;
OrderBook book;

void on_fill(const Fill&amp; f) {
    std::lock_guard lock(book_mutex);
    book.apply_fill(f);
}

void transfer(Account&amp; from, Account&amp; to, double amt) {
    std::scoped_lock lock(from.mtx, to.mtx);  // deadlock-free
    from.balance -= amt;
    to.balance += amt;
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/thread/mutex" target="_blank">cppreference — std::mutex</a>
<a href="https://en.cppreference.com/w/cpp/thread/lock_guard" target="_blank">cppreference — lock_guard</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-stdmutex-and-stdlock_guard/" target="_blank">LearnCpp — Mutex</a>
</div>`
          },
          {
            name: "Condition Variables & Unique Locks",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Condition variables let threads wait for a predicate to become true, releasing the mutex while sleeping. They are essential for producer-consumer patterns — e.g., a market data thread signals a strategy thread when new ticks arrive.</p>
<p>Always wait in a loop checking the predicate to handle spurious wakeups. <code>std::unique_lock</code> is required because the CV needs to unlock/relock the mutex internally.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>wait(lock, predicate)</code> — atomically unlocks, waits, relocks when predicate is true</li>
<li>Spurious wakeups are normal — always use a predicate loop</li>
<li><code>notify_one()</code> wakes one waiter; <code>notify_all()</code> wakes all</li>
<li><code>unique_lock</code> supports deferred locking, try-lock, and manual unlock</li>
<li>Use <code>notify_one</code> for single consumer; avoid thundering herd with <code>notify_all</code></li>
</ul>
<h4>Code Example</h4>
<pre><code>std::mutex mtx;
std::condition_variable cv;
std::queue&lt;Tick&gt; queue;
bool done = false;

void producer() {
    {
        std::lock_guard lock(mtx);
        queue.push(Tick{100.5});
    }
    cv.notify_one();
}

void consumer() {
    std::unique_lock lock(mtx);
    cv.wait(lock, [&amp;] { return !queue.empty() || done; });
    if (!queue.empty()) {
        Tick t = queue.front();
        queue.pop();
        lock.unlock();
        process(t);
    }
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/thread/condition_variable" target="_blank">cppreference — condition_variable</a>
<a href="https://en.cppreference.com/w/cpp/thread/unique_lock" target="_blank">cppreference — unique_lock</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-stdcondition_variable/" target="_blank">LearnCpp — Condition Variables</a>
</div>`
          },
          {
            name: "Atomic Operations",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p><code>std::atomic</code> provides lock-free read-modify-write operations on primitive types. Atomics are the building blocks of lock-free data structures used in HFT for counters, flags, and queue indices.</p>
<p>Operations like <code>load</code>, <code>store</code>, <code>fetch_add</code>, and <code>compare_exchange</code> compile to single CPU instructions with guaranteed atomicity.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>std::atomic&lt;T&gt;</code> for integral types, pointers, and <code>bool</code></li>
<li><code>fetch_add(1)</code> — atomic increment, returns previous value</li>
<li><code>compare_exchange_weak/strong</code> — CAS: set if current == expected</li>
<li>Default memory order is <code>seq_cst</code> (strongest, slowest)</li>
<li>Use atomics for stats counters and flags; not for complex invariants</li>
</ul>
<h4>Code Example</h4>
<pre><code>std::atomic&lt;uint64_t&gt; order_id{0};
std::atomic&lt;bool&gt; shutdown{false};

uint64_t next_id() {
    return order_id.fetch_add(1, std::memory_order_relaxed);
}

bool try_cancel(int target_id, int&amp; expected) {
    // CAS loop: only cancel if status is still PENDING
    return status.compare_exchange_strong(expected, CANCELLED);
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/atomic/atomic" target="_blank">cppreference — std::atomic</a>
<a href="https://en.cppreference.com/w/cpp/atomic/atomic/compare_exchange" target="_blank">cppreference — compare_exchange</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-stdatomic/" target="_blank">LearnCpp — Atomics</a>
</div>`
          },
          {
            name: "Memory Ordering",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>Memory ordering controls which memory operations become visible to other threads and in what order. The C++ memory model defines happens-before relationships that prevent data races without always using sequential consistency.</p>
<p>In lock-free HFT code, choosing the weakest sufficient ordering (<code>relaxed</code>, <code>acquire</code>/<code>release</code>) can shave nanoseconds off hot-path atomics compared to default <code>seq_cst</code>.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>memory_order_relaxed</code> — atomicity only, no ordering guarantees</li>
<li><code>memory_order_acquire</code> (load) — subsequent reads/writes cannot reorder before it</li>
<li><code>memory_order_release</code> (store) — prior reads/writes cannot reorder after it</li>
<li><code>memory_order_seq_cst</code> — total global order; simplest but most expensive</li>
<li>Release store + acquire load on the same atomic creates a happens-before edge</li>
</ul>
<h4>Code Example</h4>
<pre><code>std::atomic&lt;bool&gt; ready{false};
int data = 0;

void producer() {
    data = 42;
    ready.store(true, std::memory_order_release);  // publish
}

void consumer() {
    while (!ready.load(std::memory_order_acquire))  // subscribe
        ;
    assert(data == 42);  // guaranteed visible
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/atomic/memory_order" target="_blank">cppreference — Memory Order</a>
<a href="https://en.cppreference.com/w/cpp/atomic" target="_blank">cppreference — Atomic</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-stdatomic-memory-model/" target="_blank">LearnCpp — Memory Model</a>
</div>`
          },
          {
            name: "Compare-Exchange & Lock-Free Programming",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>Compare-and-swap (CAS) is the fundamental primitive for lock-free algorithms. A CAS loop retries when another thread wins the race. Lock-free guarantees system-wide progress — at least one thread succeeds per operation.</p>
<p>The ABA problem occurs when a value changes from A→B→A, fooling CAS into thinking nothing changed. Solutions include tagged pointers (version counters) or hazard pointers.</p>
<h4>Key Concepts</h4>
<ul>
<li>CAS: if <code>*ptr == expected</code>, set to <code>desired</code>; else update <code>expected</code> and retry</li>
<li>Lock-free ≠ wait-free; lock-free allows individual threads to starve</li>
<li>ABA problem: use versioned pointers or epoch-based reclamation</li>
<li>Lock-free stack: push/pop via CAS on head pointer</li>
<li>Memory reclamation is the hardest part — use epoch GC or hazard pointers</li>
</ul>
<h4>Code Example</h4>
<pre><code>struct Node { int val; Node* next; };
std::atomic&lt;Node*&gt; head{nullptr};

void push(int v) {
    Node* n = new Node{v, nullptr};
    Node* old = head.load(std::memory_order_relaxed);
    do {
        n-&gt;next = old;
    } while (!head.compare_exchange_weak(old, n,
        std::memory_order_release, std::memory_order_relaxed));
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/atomic/atomic/compare_exchange" target="_blank">cppreference — compare_exchange</a>
<a href="https://en.wikipedia.org/wiki/ABA_problem" target="_blank">Wikipedia — ABA Problem</a>
<a href="https://www.1024cores.net/home/lock-free-algorithms" target="_blank">1024cores — Lock-Free Algorithms</a>
</div>`
          },
          {
            name: "Spinlock",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>A spinlock busy-waits instead of yielding to the OS. It is appropriate when lock hold time is shorter than a context switch (~1 μs) and the contending thread is on another core. Common in kernel code and ultra-low-latency trading.</p>
<p>Variants include test-and-set (always writes cache line), test-and-test-and-set (read-only spin, write only when likely free), and exponential backoff to reduce cache coherency traffic.</p>
<h4>Key Concepts</h4>
<ul>
<li>Spinlock: atomic flag; acquire spins until CAS succeeds</li>
<li>Test-and-set hammers the cache line; test-and-test-and-set reduces writes</li>
<li>Only use when hold time &lt; context switch cost and threads are pinned</li>
<li>Never spinlock on a single-core system — guaranteed deadlock</li>
<li>Prefer <code>std::mutex</code> for general use; spinlock for known-short critical sections</li>
</ul>
<h4>Code Example</h4>
<pre><code>class Spinlock {
    std::atomic&lt;bool&gt; flag_{false};
public:
    void lock() {
        for (;;) {
            if (!flag_.exchange(true, std::memory_order_acquire))
                return;
            while (flag_.load(std::memory_order_relaxed))
                ;  // test-and-test-and-set
        }
    }
    void unlock() {
        flag_.store(false, std::memory_order_release);
    }
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/atomic/atomic_flag" target="_blank">cppreference — atomic_flag</a>
<a href="https://en.wikipedia.org/wiki/Spinlock" target="_blank">Wikipedia — Spinlock</a>
<a href="https://www.1024cores.net/home/lock-free-algorithms/tricks" target="_blank">1024cores — Lock Tricks</a>
</div>`
          },
          {
            name: "False Sharing & Cache Performance",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>False sharing occurs when threads on different cores modify different variables that share the same 64-byte cache line. Each write invalidates the line for all cores, causing massive slowdown even without logical data contention.</p>
<p>In HFT, per-thread counters, queue indices, and atomic flags must be padded or aligned to cache line boundaries to avoid this silent performance killer.</p>
<h4>Key Concepts</h4>
<ul>
<li>Cache line = 64 bytes on x86; smallest unit of cache coherency</li>
<li>False sharing: independent variables on same line cause invalidation storms</li>
<li><code>alignas(64)</code> or manual padding separates hot per-thread data</li>
<li><code>std::hardware_destructive_interference_size</code> (C++17) gives line size</li>
<li>Also pad atomic head/tail indices in SPSC/MPSC queues</li>
</ul>
<h4>Code Example</h4>
<pre><code>// BAD: counters on same cache line
struct Bad { std::atomic&lt;int&gt; a, b; };

// GOOD: each counter on its own cache line
struct alignas(64) PaddedCounter {
    std::atomic&lt;uint64_t&gt; count{0};
};

struct alignas(64) SPSCQueue {
    std::atomic&lt;size_t&gt; head{0};
    char pad1[64];
    std::atomic&lt;size_t&gt; tail{0};
    char pad2[64];
    int data[1024];
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/thread/hardware_destructive_interference_size" target="_blank">cppreference — hardware_destructive_interference_size</a>
<a href="https://en.wikipedia.org/wiki/False_sharing" target="_blank">Wikipedia — False Sharing</a>
<a href="https://www.1024cores.net/home/lock-free-algorithms/false-sharing" target="_blank">1024cores — False Sharing</a>
</div>`
          }
        ]
      },
      {
        id: "stlalgo",
        name: "STL & Algorithms",
        topics: [
          {
            name: "CPU Core Allocation Problem",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Thread pinning (CPU affinity) binds a thread to specific cores, preventing the OS scheduler from migrating it. Migration invalidates cache state and adds jitter — unacceptable for market data and order entry threads in HFT.</p>
<p>On Linux, use <code>sched_setaffinity</code> or <code>pthread_setaffinity_np</code>. Isolate cores from the general scheduler with <code>isolcpus</code> kernel parameter for dedicated trading threads.</p>
<h4>Key Concepts</h4>
<ul>
<li>CPU affinity restricts which cores a thread may run on</li>
<li><code>sched_setaffinity(pid, sizeof(cpu_set_t), &amp;cpuset)</code> on Linux</li>
<li>Pin hot threads to isolated cores; cold threads (logging) to shared cores</li>
<li>NUMA: allocate memory on the same socket as the pinned core</li>
<li>Hyperthreading siblings share execution units — often pin to physical cores only</li>
</ul>
<h4>Code Example</h4>
<pre><code>#define _GNU_SOURCE
#include &lt;sched.h&gt;
#include &lt;pthread.h&gt;

void pin_thread(int core) {
    cpu_set_t cpuset;
    CPU_ZERO(&amp;cpuset);
    CPU_SET(core, &amp;cpuset);
    pthread_setaffinity_np(pthread_self(), sizeof(cpuset), &amp;cpuset);
}

int main() {
    pin_thread(2);  // market data thread on core 2
    // process ticks with stable cache residency
}</code></pre>
<div class="resources">
<a href="https://man7.org/linux/man-pages/man2/sched_setaffinity.2.html" target="_blank">Linux man — sched_setaffinity</a>
<a href="https://en.cppreference.com/w/cpp/thread/thread/native_handle" target="_blank">cppreference — thread native_handle</a>
<a href="https://www.kernel.org/doc/html/latest/admin-guide/kernel-parameters.html" target="_blank">Kernel — isolcpus parameter</a>
</div>`
          },
          {
            name: "Variable-Length Integer Encoding",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Variable-length integer (varint) encoding uses fewer bytes for small values — each byte uses 7 data bits plus 1 continuation bit. Protocol Buffers and many exchange wire formats use varints to compact message sizes.</p>
<p>In trading protocols, sequence numbers, quantities, and timestamps often skew small, making varint encoding significantly more bandwidth-efficient than fixed-width integers.</p>
<h4>Key Concepts</h4>
<ul>
<li>Each byte: 7 bits of data, high bit = 1 means more bytes follow</li>
<li>Values 0–127 encode in 1 byte; larger values use more bytes</li>
<li>Little-endian within the varint: least significant 7-bit group first</li>
<li>ZigZag encoding maps signed ints to unsigned for efficient negative encoding</li>
<li>Decode by shifting accumulated value 7 bits per byte until continuation bit is 0</li>
</ul>
<h4>Code Example</h4>
<pre><code>int encode_varint(uint64_t val, uint8_t* buf) {
    int i = 0;
    while (val &gt;= 0x80) {
        buf[i++] = static_cast&lt;uint8_t&gt;(val | 0x80);
        val &gt;&gt;= 7;
    }
    buf[i++] = static_cast&lt;uint8_t&gt;(val);
    return i;
}

uint64_t decode_varint(const uint8_t* buf, int&amp; bytes_read) {
    uint64_t result = 0;
    int shift = 0;
    bytes_read = 0;
    do {
        uint8_t byte = buf[bytes_read++];
        result |= uint64_t(byte &amp; 0x7F) &lt;&lt; shift;
        shift += 7;
    } while (buf[bytes_read - 1] &amp; 0x80);
    return result;
}</code></pre>
<div class="resources">
<a href="https://protobuf.dev/programming-guides/encoding/" target="_blank">Protobuf — Encoding</a>
<a href="https://en.wikipedia.org/wiki/Variable-length_quantity" target="_blank">Wikipedia — Variable-Length Quantity</a>
<a href="https://en.cppreference.com/w/cpp/types/integer" target="_blank">cppreference — Integer Types</a>
</div>`
          },
          {
            name: "Progressive Binary Search",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Binary search finds an element in a sorted array in O(log n) comparisons. STL provides <code>lower_bound</code> (first element ≥ key) and <code>upper_bound</code> (first element &gt; key) — essential for price-level lookups in order books.</p>
<p>Progressive/galloping binary search starts with exponential steps then binary searchs within the bracket — useful when the target is near the current position in streaming market data.</p>
<h4>Key Concepts</h4>
<ul>
<li>Standard binary search: halve search space each iteration</li>
<li><code>std::lower_bound</code> — first position where element is not less than key</li>
<li><code>std::upper_bound</code> — first position where element is greater than key</li>
<li>Galloping search: probe index 1, 2, 4, 8... then binary search in range</li>
<li>Prefer <code>std::vector</code> + binary search over <code>std::map</code> for cache-friendly price levels</li>
</ul>
<h4>Code Example</h4>
<pre><code>std::vector&lt;int64_t&gt; prices = {100, 105, 110, 115, 120};

// Find first price &gt;= 108
auto it = std::lower_bound(prices.begin(), prices.end(), 108);
// *it == 110

// Order book: find insertion point for new limit order
auto pos = std::lower_bound(levels.begin(), levels.end(), new_price,
    [](const Level&amp; l, int64_t p) { return l.price &lt; p; });

// Galloping from hint index
int gallop(const std::vector&lt;int&gt;&amp; v, int hint, int key) {
    int lo = hint, hi = hint + 1;
    while (hi &lt; (int)v.size() &amp;&amp; v[hi] &lt; key) { lo = hi; hi *= 2; }
    return *std::lower_bound(v.begin() + lo, v.begin() + std::min(hi, (int)v.size()), key);
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/algorithm/lower_bound" target="_blank">cppreference — lower_bound</a>
<a href="https://en.cppreference.com/w/cpp/algorithm/upper_bound" target="_blank">cppreference — upper_bound</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-iterators/" target="_blank">LearnCpp — Iterators</a>
</div>`
          },
          {
            name: "Efficient Itoa Implementation",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Converting integers to strings (<code>itoa</code>) is called millions of times per second in logging, serialization, and FIX/JSON encoding. <code>std::to_string</code> allocates heap memory — too slow for hot paths.</p>
<p>Fast implementations use lookup tables for digit pairs, process two digits at a time, and write into a pre-allocated buffer without branches where possible.</p>
<h4>Key Concepts</h4>
<ul>
<li>Avoid <code>std::to_string</code> and <code>sprintf</code> in hot paths — they allocate</li>
<li>Lookup table for pairs of digits: <code>"00", "01", ..., "99"</code></li>
<li>Divide/modulo by 100 to extract two digits per iteration</li>
<li>Write digits backwards into a stack buffer, then reverse or track end pointer</li>
<li>Branchless tricks: compute digit count via leading-zero count (CLZ)</li>
</ul>
<h4>Code Example</h4>
<pre><code>static const char digits[200] =
    "00010203040506070809"
    "10111213141516171819"
    /* ... up to 99 */;

char* itoa_fast(int value, char* buf) {
    char* p = buf;
    if (value &lt; 0) { *p++ = '-'; value = -value; }
    char temp[16];
    int i = 0;
    while (value &gt;= 100) {
        int rem = value % 100;
        value /= 100;
        temp[i++] = digits[rem * 2 + 1];
        temp[i++] = digits[rem * 2];
    }
    temp[i++] = digits[value * 2 + (value &lt; 10 ? 1 : 0)];
    if (value &gt;= 10) temp[i++] = digits[value * 2];
    while (i &gt; 0) *p++ = temp[--i];
    *p = '\0';
    return p;
}</code></pre>
<div class="resources">
<a href="https://github.com/miloyip/itoa-benchmark" target="_blank">miloyip — itoa Benchmark</a>
<a href="https://en.cppreference.com/w/cpp/string/basic_string/to_string" target="_blank">cppreference — to_string</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-strings/" target="_blank">LearnCpp — Strings</a>
</div>`
          }
        ]
      },
      {
        id: "queues",
        name: "Queues",
        topics: [
          {
            name: "Linked List based Queue",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>A linked-list queue implements FIFO with enqueue at the tail and dequeue from the head. Each node holds data and a pointer to the next node. Simple to implement but poor cache locality — each node is a separate heap allocation.</p>
<p>Use linked-list queues for learning and low-throughput paths. For HFT hot paths, prefer array-based ring buffers or memory-pooled nodes to avoid malloc latency spikes.</p>
<h4>Key Concepts</h4>
<ul>
<li>FIFO: enqueue at tail, dequeue from head — O(1) both operations</li>
<li>Each node: <code>{ T data; Node* next; }</code> allocated on heap</li>
<li>Maintain <code>head</code> and <code>tail</code> pointers for O(1) enqueue</li>
<li>Poor cache locality: each access is a pointer chase (cache miss)</li>
<li><code>malloc</code> per enqueue is unpredictable — avoid in latency-critical paths</li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename T&gt;
class LinkedQueue {
    struct Node { T data; Node* next; };
    Node* head_ = nullptr;
    Node* tail_ = nullptr;
public:
    void enqueue(T val) {
        Node* n = new Node{std::move(val), nullptr};
        if (tail_) tail_-&gt;next = n; else head_ = n;
        tail_ = n;
    }
    bool dequeue(T&amp; out) {
        if (!head_) return false;
        Node* old = head_;
        out = std::move(old-&gt;data);
        head_ = old-&gt;next;
        if (!head_) tail_ = nullptr;
        delete old;
        return true;
    }
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/container/queue" target="_blank">cppreference — std::queue</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-linked-lists/" target="_blank">LearnCpp — Linked Lists</a>
<a href="https://en.wikipedia.org/wiki/Queue_(abstract_data_type)" target="_blank">Wikipedia — Queue ADT</a>
</div>`
          },
          {
            name: "Memory-Pooled Linked List Queue",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>A memory pool pre-allocates a block of nodes, eliminating per-operation <code>malloc</code>/<code>free</code> calls. Nodes are recycled through a free list. This removes allocator contention and latency jitter in the hot path.</p>
<p>HFT systems commonly use object pools for order objects, message nodes, and event structs — predictable memory usage and nanosecond-level allocation.</p>
<h4>Key Concepts</h4>
<ul>
<li>Pre-allocate a fixed array of nodes at startup</li>
<li>Free list: singly-linked chain of available nodes via <code>next</code> pointer</li>
<li>Allocate: pop from free list; Deallocate: push back to free list</li>
<li>Pool exhaustion: block, drop, or fall back to heap (define policy)</li>
<li>Align pool to cache line; consider per-thread pools to avoid contention</li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename T, size_t N&gt;
class PooledQueue {
    struct Node { T data; Node* next; };
    Node pool_[N];
    Node* free_list_ = nullptr;
    Node* head_ = nullptr, *tail_ = nullptr;
public:
    PooledQueue() {
        for (size_t i = 0; i &lt; N - 1; ++i) pool_[i].next = &amp;pool_[i + 1];
        pool_[N-1].next = nullptr;
        free_list_ = &amp;pool_[0];
    }
    bool enqueue(const T&amp; val) {
        if (!free_list_) return false;
        Node* n = free_list_; free_list_ = n-&gt;next;
        n-&gt;data = val; n-&gt;next = nullptr;
        if (tail_) tail_-&gt;next = n; else head_ = n;
        tail_ = n; return true;
    }
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/memory/allocator" target="_blank">cppreference — Allocator</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-dynamic-memory-allocation/" target="_blank">LearnCpp — Dynamic Memory</a>
<a href="https://en.wikipedia.org/wiki/Memory_pool" target="_blank">Wikipedia — Memory Pool</a>
</div>`
          },
          {
            name: "Array based Queue",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>An array-based queue uses a circular buffer (ring buffer) with head and tail indices wrapping around a fixed-size array. Enqueue and dequeue are O(1) with excellent cache locality — the preferred design for SPSC queues in HFT.</p>
<p>Capacity is fixed at compile time or construction. When full, the producer must block, drop, or overwrite (depending on policy).</p>
<h4>Key Concepts</h4>
<ul>
<li>Circular buffer: <code>head</code> and <code>tail</code> indices modulo capacity</li>
<li>Enqueue: write at <code>tail</code>, advance <code>tail = (tail + 1) % cap</code></li>
<li>Dequeue: read at <code>head</code>, advance <code>head = (head + 1) % cap</code></li>
<li>Full when <code>(tail + 1) % cap == head</code>; empty when <code>head == tail</code></li>
<li>Power-of-2 capacity enables bitmask: <code>idx &amp; (cap - 1)</code> instead of modulo</li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename T, size_t Cap&gt;
class RingBuffer {
    T data_[Cap];
    size_t head_ = 0, tail_ = 0;
public:
    bool push(const T&amp; val) {
        size_t next = (tail_ + 1) &amp; (Cap - 1);
        if (next == head_) return false;  // full
        data_[tail_] = val;
        tail_ = next;
        return true;
    }
    bool pop(T&amp; out) {
        if (head_ == tail_) return false;
        out = data_[head_];
        head_ = (head_ + 1) &amp; (Cap - 1);
        return true;
    }
};</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Circular_buffer" target="_blank">Wikipedia — Circular Buffer</a>
<a href="https://en.cppreference.com/w/cpp/container/queue" target="_blank">cppreference — std::queue</a>
<a href="https://www.boost.org/doc/libs/release/doc/html/circular_buffer.html" target="_blank">Boost — circular_buffer</a>
</div>`
          },
          {
            name: "Resizing Array based Queue",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>A resizing ring buffer grows when full by allocating a larger array and compacting elements. Amortized O(1) enqueue, but resizing causes a latency spike — problematic for real-time trading unless you pre-size correctly.</p>
<p>Typical strategy: double capacity on resize, copy elements starting from head in order. In production, size the buffer for peak throughput and treat resize as a rare fallback.</p>
<h4>Key Concepts</h4>
<ul>
<li>Resize when full: allocate 2× capacity, copy head→tail in linear order</li>
<li>Amortized O(1) push; worst-case O(n) on resize</li>
<li>Geometric growth (doubling) keeps amortized cost constant</li>
<li>Pre-allocate for peak message rate to avoid resize in production</li>
<li>Track <code>size_</code> separately to handle full/empty without wasting a slot</li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename T&gt;
class DynamicQueue {
    std::vector&lt;T&gt; data_;
    size_t head_ = 0, size_ = 0;
    void grow() {
        size_t cap = data_.size();
        std::vector&lt;T&gt; bigger(cap ? cap * 2 : 64);
        for (size_t i = 0; i &lt; size_; ++i)
            bigger[i] = std::move(data_[(head_ + i) % cap]);
        data_ = std::move(bigger);
        head_ = 0;
    }
public:
    void push(T val) {
        if (size_ == data_.size()) grow();
        data_[(head_ + size_) % data_.size()] = std::move(val);
        ++size_;
    }
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/container/vector" target="_blank">cppreference — std::vector</a>
<a href="https://en.wikipedia.org/wiki/Dynamic_array" target="_blank">Wikipedia — Dynamic Array</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-stdvector/" target="_blank">LearnCpp — std::vector</a>
</div>`
          },
          {
            name: "Segmented Deque",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>A segmented deque stores elements in fixed-size blocks (segments) indexed by a map of pointers. Insertion at both ends is O(1) without reallocation of the entire container — the design behind <code>std::deque</code>.</p>
<p>Unlike <code>std::vector</code>, deque does not invalidate pointers on growth, making it useful when other structures hold pointers into the container. Trade-off: slightly worse locality than a flat array.</p>
<h4>Key Concepts</h4>
<ul>
<li>Array of block pointers (map) + fixed-size blocks (e.g., 512 elements)</li>
<li>O(1) push_front and push_back without full reallocation</li>
<li>Pointer stability: references remain valid after push on other ends</li>
<li>Random access: <code>map[i / block_size][i % block_size]</code></li>
<li>More pointer indirection than vector — worse sequential scan performance</li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename T, size_t BS = 512&gt;
class SegmentedDeque {
    std::vector&lt;std::array&lt;T, BS&gt;&gt; blocks_;
    size_t front_block_ = 0, front_idx_ = 0;
    size_t back_block_ = 0, back_idx_ = 0;
    size_t size_ = 0;
public:
    void push_back(const T&amp; val) {
        blocks_[back_block_][back_idx_] = val;
        if (++back_idx_ == BS) { back_idx_ = 0; ++back_block_; blocks_.resize(back_block_ + 1); }
        ++size_;
    }
    T&amp; operator[](size_t i) {
        size_t block = (front_block_ + (front_idx_ + i) / BS) % blocks_.size();
        return blocks_[block][(front_idx_ + i) % BS];
    }
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/container/deque" target="_blank">cppreference — std::deque</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-stddeque/" target="_blank">LearnCpp — std::deque</a>
<a href="https://en.wikipedia.org/wiki/Deque" target="_blank">Wikipedia — Deque</a>
</div>`
          }
        ]
      },
      {
        id: "mtqueues",
        name: "Multithreaded\nQueues",
        topics: [
          {
            name: "Linked List Based SPSC Blocking Queue",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>A Single-Producer Single-Consumer (SPSC) blocking queue has exactly one thread enqueuing and one dequeuing. A mutex protects the linked list; a condition variable signals the consumer when data arrives.</p>
<p>SPSC is the most common pattern in trading: market data thread → strategy thread, or order manager → gateway thread. Simpler and faster than MPMC alternatives.</p>
<h4>Key Concepts</h4>
<ul>
<li>SPSC: one producer, one consumer — no contention on the same end</li>
<li>Mutex + condition variable for blocking dequeue</li>
<li>Producer <code>notify_one</code> after enqueue; consumer waits on empty queue</li>
<li>Consider lock-free SPSC ring buffer for sub-microsecond latency</li>
<li>Shutdown: set a <code>done</code> flag and <code>notify_one</code> to unblock consumer</li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename T&gt;
class SPSCBlockingQueue {
    std::mutex mtx_;
    std::condition_variable cv_;
    std::queue&lt;T&gt; q_;
public:
    void push(T val) {
        { std::lock_guard lock(mtx_); q_.push(std::move(val)); }
        cv_.notify_one();
    }
    T pop() {
        std::unique_lock lock(mtx_);
        cv_.wait(lock, [&amp;] { return !q_.empty(); });
        T val = std::move(q_.front()); q_.pop();
        return val;
    }
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/thread/condition_variable" target="_blank">cppreference — condition_variable</a>
<a href="https://www.1024cores.net/home/lock-free-algorithms/queues" target="_blank">1024cores — Queue Algorithms</a>
<a href="https://en.cppreference.com/w/cpp/container/queue" target="_blank">cppreference — std::queue</a>
</div>`
          },
          {
            name: "Linked List Based MPMC Blocking Queue",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>A Multi-Producer Multi-Consumer (MPMC) blocking queue allows any number of threads to enqueue and dequeue concurrently. A single mutex guards the entire linked list — simple but contended under high parallelism.</p>
<p>Use MPMC when multiple strategy threads feed a shared order router, or multiple consumers process a work queue. Lock-free MPMC alternatives exist but are significantly more complex.</p>
<h4>Key Concepts</h4>
<ul>
<li>All producers and consumers contend on one mutex — bottleneck at scale</li>
<li><code>notify_one</code> on enqueue; consumers wait when empty</li>
<li>Consider separate locks for head/tail only if algorithm supports it</li>
<li>Throughput degrades with core count due to mutex contention</li>
<li>For HFT, prefer dedicated SPSC queues per thread pair over shared MPMC</li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename T&gt;
class MPMCBlockingQueue {
    mutable std::mutex mtx_;
    std::condition_variable not_empty_, not_full_;
    std::queue&lt;T&gt; q_;
    size_t max_size_;
public:
    void push(T val) {
        std::unique_lock lock(mtx_);
        not_full_.wait(lock, [&amp;] { return q_.size() &lt; max_size_; });
        q_.push(std::move(val));
        not_empty_.notify_one();
    }
    T pop() {
        std::unique_lock lock(mtx_);
        not_empty_.wait(lock, [&amp;] { return !q_.empty(); });
        T val = std::move(q_.front()); q_.pop();
        not_full_.notify_one();
        return val;
    }
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/thread/mutex" target="_blank">cppreference — std::mutex</a>
<a href="https://www.1024cores.net/home/lock-free-algorithms/queues" target="_blank">1024cores — Lock-Free Queues</a>
<a href="https://en.cppreference.com/w/cpp/thread/condition_variable" target="_blank">cppreference — condition_variable</a>
</div>`
          },
          {
            name: "Array-Based MPMC Blocking Queue",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>A bounded array-based MPMC queue uses a circular buffer with mutex and two condition variables (not empty, not full). Bounded capacity provides backpressure — producers block when the buffer is full, preventing unbounded memory growth.</p>
<p>This pattern is common in pipeline stages where downstream processing must throttle upstream producers, such as exchange feed handlers with finite buffering.</p>
<h4>Key Concepts</h4>
<ul>
<li>Fixed-size ring buffer — bounded memory, natural backpressure</li>
<li>Two condition variables: <code>not_empty</code> and <code>not_full</code></li>
<li>Mutex protects head, tail, and buffer access</li>
<li>Cache-friendly: contiguous array vs linked list pointer chasing</li>
<li>Size the buffer for burst tolerance (e.g., 10ms of peak message rate)</li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename T, size_t Cap&gt;
class BoundedMPMCQueue {
    std::array&lt;T, Cap&gt; buf_;
    size_t head_ = 0, tail_ = 0, size_ = 0;
    std::mutex mtx_;
    std::condition_variable not_empty_, not_full_;
public:
    void push(T val) {
        std::unique_lock lock(mtx_);
        not_full_.wait(lock, [&amp;] { return size_ &lt; Cap; });
        buf_[tail_] = std::move(val);
        tail_ = (tail_ + 1) % Cap; ++size_;
        not_empty_.notify_one();
    }
    T pop() {
        std::unique_lock lock(mtx_);
        not_empty_.wait(lock, [&amp;] { return size_ &gt; 0; });
        T val = std::move(buf_[head_]);
        head_ = (head_ + 1) % Cap; --size_;
        not_full_.notify_one();
        return val;
    }
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/thread/condition_variable" target="_blank">cppreference — condition_variable</a>
<a href="https://en.wikipedia.org/wiki/Circular_buffer" target="_blank">Wikipedia — Circular Buffer</a>
<a href="https://www.1024cores.net/home/lock-free-algorithms/queues" target="_blank">1024cores — Queue Algorithms</a>
</div>`
          },
          {
            name: "SPSC Lock-Free Queue",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>The Lamport SPSC lock-free queue uses a circular buffer with atomic head and tail indices. Only the producer writes <code>tail</code>; only the consumer writes <code>head</code> — no CAS needed, just relaxed/acquire-release ordering.</p>
<p>This is the gold standard for ultra-low-latency inter-thread communication in HFT — no mutex, no syscalls, predictable nanosecond latency.</p>
<h4>Key Concepts</h4>
<ul>
<li>Producer owns <code>tail</code>; consumer owns <code>head</code> — single writer each</li>
<li>Producer: acquire-release on tail store; consumer: acquire-release on head store</li>
<li>Pad head and tail to separate cache lines (avoid false sharing)</li>
<li>Capacity N+1 slots to distinguish full from empty</li>
<li>Power-of-2 size for bitmask indexing</li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename T, size_t Cap&gt;
class SPSCLockFreeQueue {
    static_assert((Cap &amp; (Cap - 1)) == 0, "power of 2");
    std::array&lt;T, Cap&gt; buf_;
    alignas(64) std::atomic&lt;size_t&gt; head_{0};
    alignas(64) std::atomic&lt;size_t&gt; tail_{0};
public:
    bool push(const T&amp; val) {
        size_t t = tail_.load(std::memory_order_relaxed);
        size_t next = (t + 1) &amp; (Cap - 1);
        if (next == head_.load(std::memory_order_acquire)) return false;
        buf_[t] = val;
        tail_.store(next, std::memory_order_release);
        return true;
    }
    bool pop(T&amp; out) {
        size_t h = head_.load(std::memory_order_relaxed);
        if (h == tail_.load(std::memory_order_acquire)) return false;
        out = buf_[h];
        head_.store((h + 1) &amp; (Cap - 1), std::memory_order_release);
        return true;
    }
};</code></pre>
<div class="resources">
<a href="https://www.1024cores.net/home/lock-free-algorithms/queues/bounded-mpmc-queue" target="_blank">1024cores — Bounded SPSC Queue</a>
<a href="https://en.cppreference.com/w/cpp/atomic/atomic" target="_blank">cppreference — std::atomic</a>
<a href="https://en.cppreference.com/w/cpp/atomic/memory_order" target="_blank">cppreference — Memory Order</a>
</div>`
          },
          {
            name: "MPSC Lock-Free Queue",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>A Multi-Producer Single-Consumer (MPSC) lock-free queue allows multiple threads to enqueue concurrently while one thread dequeues. The classic design uses an intrusive linked list with producers CAS-ing the tail pointer.</p>
<p>Ideal for aggregating events from multiple market data feeds into a single strategy thread, or multiple order generators into one gateway sender.</p>
<h4>Key Concepts</h4>
<ul>
<li>Producers CAS the <code>tail</code> pointer to append nodes; single consumer advances <code>head</code></li>
<li>Intrusive list: nodes embedded in message objects — no separate allocation</li>
<li>Consumer reclaims nodes after dequeue (or uses epoch-based memory reclamation)</li>
<li>Producer contention on tail CAS — scales poorly beyond ~4 producers</li>
<li>Dummy head node simplifies empty-queue edge cases</li>
</ul>
<h4>Code Example</h4>
<pre><code>struct Node { std::atomic&lt;Node*&gt; next{nullptr}; int data; };
std::atomic&lt;Node*&gt; head;
std::atomic&lt;Node*&gt; tail;

void mpsc_push(Node* node) {
    node-&gt;next.store(nullptr, std::memory_order_relaxed);
    Node* prev = tail.exchange(node, std::memory_order_acq_rel);
    prev-&gt;next.store(node, std::memory_order_release);
}

Node* mpsc_pop() {
    Node* h = head.load(std::memory_order_acquire);
    Node* next = h-&gt;next.load(std::memory_order_acquire);
    if (!next) return nullptr;
    head.store(next, std::memory_order_release);
    return next;
}</code></pre>
<div class="resources">
<a href="https://www.1024cores.net/home/lock-free-algorithms/queues/intrusive-mpsc-node-based-queue" target="_blank">1024cores — MPSC Node Queue</a>
<a href="https://en.cppreference.com/w/cpp/atomic/atomic/compare_exchange" target="_blank">cppreference — compare_exchange</a>
<a href="https://www.1024cores.net/home/lock-free-algorithms/queues" target="_blank">1024cores — Queue Algorithms</a>
</div>`
          },
          {
            name: "Array-Based MPSC Lock-Free Queue",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>A bounded MPSC lock-free queue uses atomic indices: producers claim slots via <code>fetch_add</code> on a write index, then publish data. The single consumer advances a read index. This avoids linked-list pointer chasing and improves cache locality.</p>
<p>Bounded capacity means producers must handle backpressure when the queue is full — spin, drop, or overwrite depending on policy.</p>
<h4>Key Concepts</h4>
<ul>
<li>Producers: <code>slot = write_idx.fetch_add(1)</code>, write data, set ready flag</li>
<li>Consumer: read at <code>read_idx</code>, advance when slot is ready</li>
<li>Slot sequence numbers or per-slot atomic flags coordinate visibility</li>
<li>Bounded: producer checks <code>write - read &lt; capacity</code> before claiming</li>
<li>Better cache locality than linked-list MPSC; fixed memory footprint</li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename T, size_t Cap&gt;
class MPSCLockFreeQueue {
    struct Slot { std::atomic&lt;bool&gt; ready{false}; T data; };
    std::array&lt;Slot, Cap&gt; slots_;
    alignas(64) std::atomic&lt;size_t&gt; write_{0};
    alignas(64) std::atomic&lt;size_t&gt; read_{0};
public:
    bool push(const T&amp; val) {
        size_t w = write_.load(std::memory_order_relaxed);
        if (w - read_.load(std::memory_order_acquire) &gt;= Cap) return false;
        w = write_.fetch_add(1, std::memory_order_relaxed);
        slots_[w % Cap].data = val;
        slots_[w % Cap].ready.store(true, std::memory_order_release);
        return true;
    }
};</code></pre>
<div class="resources">
<a href="https://www.1024cores.net/home/lock-free-algorithms/queues/bounded-mpmc-queue" target="_blank">1024cores — Bounded MPMC Queue</a>
<a href="https://en.cppreference.com/w/cpp/atomic/atomic/fetch_add" target="_blank">cppreference — fetch_add</a>
<a href="https://en.cppreference.com/w/cpp/atomic/memory_order" target="_blank">cppreference — Memory Order</a>
</div>`
          }
        ]
      },
      {
        id: "tplbasics",
        name: "Templates Basics",
        topics: [
          {
            name: "Templates & Type Deduction",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Templates let you write generic code parameterized by type. The compiler generates specialized code at compile time — zero runtime overhead. Type deduction automatically infers template parameters from function arguments.</p>
<p>In HFT, templates enable zero-cost abstractions: generic serializers, type-safe message handlers, and compile-time dispatch without virtual function overhead.</p>
<h4>Key Concepts</h4>
<ul>
<li>Function templates: <code>template&lt;typename T&gt; void f(T&amp; x)</code></li>
<li>Class templates: <code>template&lt;typename T&gt; class Container</code></li>
<li>CTAD (C++17): <code>std::pair p(1, 2.0)</code> deduces <code>pair&lt;int, double&gt;</code></li>
<li><code>auto</code> in templates deduces from return expressions</li>
<li>Explicit instantiation: <code>template class Queue&lt;Order&gt;;</code> controls compile time</li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename T&gt;
T max_val(const T&amp; a, const T&amp; b) { return a &gt; b ? a : b; }

template&lt;typename Msg, typename Handler&gt;
void dispatch(const Msg&amp; msg, Handler&amp; h) {
    h.on_message(msg);  // monomorphized per Handler type
}

// CTAD
std::vector v{1, 2, 3};  // vector&lt;int&gt;

int main() {
    dispatch(Tick{100.5}, my_handler);  // no virtual dispatch
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/templates" target="_blank">cppreference — Templates</a>
<a href="https://en.cppreference.com/w/cpp/language/class_template_argument_deduction" target="_blank">cppreference — CTAD</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-function-templates/" target="_blank">LearnCpp — Function Templates</a>
</div>`
          },
          {
            name: "Variadic Templates",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Variadic templates accept a variable number of type or value parameters using parameter packs (<code>typename... Args</code>). C++17 fold expressions simplify pack expansion into concise one-liners.</p>
<p>Used in HFT for generic logging, tuple-like message builders, and compile-time format string validation.</p>
<h4>Key Concepts</h4>
<ul>
<li>Parameter pack: <code>template&lt;typename... Ts&gt;</code> or <code>template&lt;int... Is&gt;</code></li>
<li>Pack expansion: <code>func(args...)</code> expands to <code>func(a1, a2, a3)</code></li>
<li>Fold expressions: <code>(args + ...)</code> sums all args; <code>(..., process(args))</code> expands statements</li>
<li><code>sizeof...(pack)</code> returns number of elements in a pack</li>
<li>Recursive unpacking is the C++14 approach; folds are preferred in C++17+</li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename... Args&gt;
void log(const char* fmt, Args&amp;&amp;... args) {
    // format and write fmt with args...
    ((std::cout &lt;&lt; args &lt;&lt; " "), ...);  // fold over comma
    std::cout &lt;&lt; "\\n";
}

template&lt;typename... Ts&gt;
auto sum(Ts... vals) { return (vals + ...); }

int main() {
    log("trade", "AAPL", 150.25, 100);
    auto s = sum(1, 2, 3, 4);  // 10
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/parameter_pack" target="_blank">cppreference — Parameter Pack</a>
<a href="https://en.cppreference.com/w/cpp/language/fold" target="_blank">cppreference — Fold Expressions</a>
<a href="https://www.learncpp.com/cpp-tutorial/variadic-templates/" target="_blank">LearnCpp — Variadic Templates</a>
</div>`
          },
          {
            name: "Perfect Forwarding",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Perfect forwarding preserves the value category (lvalue/rvalue) of arguments through wrapper functions. Universal references (<code>T&amp;&amp;</code> in a deduced context) bind to both lvalues and rvalues; <code>std::forward</code> casts back to the original category.</p>
<p>Essential for factory functions, emplace wrappers, and generic containers that must efficiently forward arguments without extra copies.</p>
<h4>Key Concepts</h4>
<ul>
<li>Universal reference: <code>T&amp;&amp;</code> where T is deduced from a forwarding reference</li>
<li><code>std::forward&lt;T&gt;(arg)</code> — conditional cast to lvalue or rvalue</li>
<li>Enables emplace semantics: construct in-place from forwarded args</li>
<li>Do not use <code>std::move</code> on universal references — use <code>forward</code></li>
<li>Reference collapsing: <code>T&amp; &amp;&amp;</code> → <code>T&amp;</code>; <code>T&amp;&amp; &amp;&amp;</code> → <code>T&amp;&amp;</code></li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename T, typename... Args&gt;
std::unique_ptr&lt;T&gt; make(Args&amp;&amp;... args) {
    return std::unique_ptr&lt;T&gt;(new T(std::forward&lt;Args&gt;(args)...));
}

template&lt;typename T&gt;
class Queue {
public:
    template&lt;typename... Args&gt;
    void emplace(Args&amp;&amp;... args) {
        buf_[tail_++] = T(std::forward&lt;Args&gt;(args)...);
    }
};

auto o = make&lt;Order&gt;(Side::Buy, 150.25, 100);  // perfect forward</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/utility/forward" target="_blank">cppreference — std::forward</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-stdmove-and-stdforward/" target="_blank">LearnCpp — std::forward</a>
<a href="https://en.cppreference.com/w/cpp/language/reference" target="_blank">cppreference — References</a>
</div>`
          },
          {
            name: "Nth Argument Access",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Accessing the Nth type or value from a parameter pack is a common metaprogramming task. Techniques include recursive template unpacking, <code>std::tuple_element</code>, and index sequence utilities.</p>
<p>Used to build generic message parsers, tuple-like accessors, and compile-time field selection in trading protocol frameworks.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>std::tuple_element_t&lt;N, std::tuple&lt;Ts...&gt;&gt;</code> — Nth type from pack</li>
<li><code>std::index_sequence&lt;Is...&gt;</code> — compile-time index pack for expansion</li>
<li>Recursive approach: peel first arg, decrement N until N == 0</li>
<li><code>std::get&lt;N&gt;(tuple)</code> — runtime access to Nth element</li>
<li>C++20 <code>std::get&lt;N&gt;(tuple&lt;Ts...&gt;)</code> works with template arg lists in some contexts</li>
</ul>
<h4>Code Example</h4>
<pre><code>// Get Nth type from pack
template&lt;size_t N, typename T, typename... Rest&gt;
struct nth_type { using type = typename nth_type&lt;N-1, Rest...&gt;::type; };
template&lt;typename T, typename... Rest&gt;
struct nth_type&lt;0, T, Rest...&gt; { using type = T; };

template&lt;size_t N, typename... Ts&gt;
using nth_t = typename nth_type&lt;N, Ts...&gt;::type;

// Get Nth value via index_sequence
template&lt;size_t N, typename... Args&gt;
auto get_nth(Args&amp;&amp;... args) {
    auto tup = std::forward_as_tuple(args...);
    return std::get&lt;N&gt;(tup);
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/utility/tuple/tuple_element" target="_blank">cppreference — tuple_element</a>
<a href="https://en.cppreference.com/w/cpp/utility/integer_sequence" target="_blank">cppreference — integer_sequence</a>
<a href="https://www.learncpp.com/cpp-tutorial/variadic-templates/" target="_blank">LearnCpp — Variadic Templates</a>
</div>`
          },
          {
            name: "Simple unique_ptr",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Implementing <code>unique_ptr</code> from scratch demonstrates move-only ownership, custom deleters, and the Rule of Five. The pointer is deleted in the destructor; copy operations are deleted.</p>
<p>Understanding unique_ptr internals helps you build custom RAII wrappers for exchange API handles, shared memory mappings, and DMA buffers.</p>
<h4>Key Concepts</h4>
<ul>
<li>Single owner: move-only, destructor calls <code>delete ptr_</code></li>
<li><code>operator*</code>, <code>operator-&gt;</code>, <code>get()</code>, <code>reset()</code>, <code>release()</code></li>
<li>Custom deleter: <code>unique_ptr&lt;T, Deleter&gt;</code> — second template parameter</li>
<li><code>make_unique</code> (C++14): exception-safe single allocation</li>
<li>Array specialization: <code>unique_ptr&lt;T[]&gt;</code> uses <code>delete[]</code></li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename T&gt;
class unique_ptr {
    T* ptr_ = nullptr;
public:
    explicit unique_ptr(T* p = nullptr) : ptr_(p) {}
    ~unique_ptr() { delete ptr_; }
    unique_ptr(const unique_ptr&amp;) = delete;
    unique_ptr&amp; operator=(const unique_ptr&amp;) = delete;
    unique_ptr(unique_ptr&amp;&amp; o) noexcept : ptr_(o.ptr_) { o.ptr_ = nullptr; }
    unique_ptr&amp; operator=(unique_ptr&amp;&amp; o) noexcept {
        delete ptr_; ptr_ = o.ptr_; o.ptr_ = nullptr; return *this;
    }
    T&amp; operator*() const { return *ptr_; }
    T* operator-&gt;() const { return ptr_; }
    T* get() const { return ptr_; }
    T* release() { T* p = ptr_; ptr_ = nullptr; return p; }
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/memory/unique_ptr" target="_blank">cppreference — unique_ptr</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-smart-pointers/" target="_blank">LearnCpp — Smart Pointers</a>
<a href="https://en.cppreference.com/w/cpp/memory/unique_ptr/make_unique" target="_blank">cppreference — make_unique</a>
</div>`
          },
          {
            name: "Simple Tuple Implementation",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>A tuple is a fixed-size collection of heterogeneous types. The standard implementation uses recursive inheritance: <code>tuple&lt;T, Ts...&gt;</code> inherits from <code>tuple&lt;Ts...&gt;</code> and stores <code>T</code> as a member.</p>
<p>Tuple techniques — index sequences, recursive templates — underpin many HFT metaprogramming patterns for compile-time message schemas.</p>
<h4>Key Concepts</h4>
<ul>
<li>Recursive inheritance stores each element at a different base class offset</li>
<li><code>std::get&lt;N&gt;</code> uses <code>tuple_element</code> + index sequence to access Nth element</li>
<li>Empty base optimization: zero-size types add no size overhead</li>
<li><code>tuple_size</code>, <code>tuple_element</code> provide compile-time metadata</li>
<li>Structured bindings (C++17): <code>auto [price, qty] = tuple;</code></li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename... Ts&gt; struct tuple;

template&lt;typename Head, typename... Tail&gt;
struct tuple&lt;Head, Tail...&gt; : tuple&lt;Tail...&gt; {
    Head head;
    tuple(Head h, Tail... t) : tuple&lt;Tail...&gt;(t...), head(h) {}
};
template&lt;&gt; struct tuple&lt;&gt; {};

template&lt;size_t N, typename... Ts&gt;
auto&amp; get(tuple&lt;Ts...&gt;&amp; t) {
    if constexpr (N == 0) return static_cast&lt;tuple&lt;Ts...&gt;&amp;&gt;(t).head;
    else return get&lt;N-1&gt;(static_cast&lt;tuple&lt;Ts...&gt;&amp;&gt;(t));
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/utility/tuple" target="_blank">cppreference — std::tuple</a>
<a href="https://en.cppreference.com/w/cpp/utility/tuple/get" target="_blank">cppreference — std::get</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-stdtuple/" target="_blank">LearnCpp — std::tuple</a>
</div>`
          },
          {
            name: "shared_ptr with Custom Deleter",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p><code>shared_ptr</code> uses a control block (ref count + deleter) separate from the managed object. Custom deleters allow wrapping C APIs (<code>close</code>, <code>munmap</code>, <code>free</code>) in shared ownership semantics.</p>
<p>In trading systems, custom deleters manage exchange session handles, mmap'd market data files, and GPU buffers with type-erased cleanup.</p>
<h4>Key Concepts</h4>
<ul>
<li>Control block: strong count, weak count, and type-erased deleter</li>
<li><code>shared_ptr&lt;T&gt;(ptr, deleter)</code> — deleter called when last ref dies</li>
<li>Type erasure: deleter stored as function pointer or callable in control block</li>
<li><code>make_shared</code> allocates object + control block in one allocation</li>
<li>Custom deleter enables <code>shared_ptr&lt;int&gt;</code> wrapping <code>int*</code> from <code>mmap</code></li>
</ul>
<h4>Code Example</h4>
<pre><code>// Wrap a file descriptor
auto file_deleter = [](int* fd) {
    if (fd &amp;&amp; *fd &gt;= 0) close(*fd);
    delete fd;
};

std::shared_ptr&lt;int&gt; open_file(const char* path) {
    int* fd = new int(::open(path, O_RDONLY));
    return {fd, file_deleter};
}

// Wrap mmap'd memory
auto mmap_deleter = [](void* p) { munmap(p, size); };
std::shared_ptr&lt;void&gt; map_file(int fd, size_t size) {
    void* p = mmap(nullptr, size, PROT_READ, MAP_SHARED, fd, 0);
    return {p, [size](void* p) { munmap(p, size); }};
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/memory/shared_ptr" target="_blank">cppreference — shared_ptr</a>
<a href="https://en.cppreference.com/w/cpp/memory/shared_ptr/make_shared" target="_blank">cppreference — make_shared</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-smart-pointers/" target="_blank">LearnCpp — Smart Pointers</a>
</div>`
          }
        ]
      },
      {
        id: "tpladvanced",
        name: "Templates\nAdvanced",
        topics: [
          {
            name: "Type Traits and Metafunctions",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Type traits are compile-time predicates and properties of types (<code>std::is_integral</code>, <code>std::is_same</code>). Metafunctions transform types at compile time. Combined with SFINAE, they enable conditional compilation and overload resolution based on type properties.</p>
<p>In HFT frameworks, type traits select optimal serialization paths, validate message types at compile time, and enable <code>enable_if</code> guards on template functions.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>std::is_same_v&lt;T, U&gt;</code> — true if T and U are the same type</li>
<li><code>std::enable_if_t&lt;cond, T&gt;</code> — T if cond is true, otherwise SFINAE failure</li>
<li>SFINAE: Substitution Failure Is Not An Error — invalid overloads are silently removed</li>
<li>C++20 concepts replace many SFINAE patterns with readable constraints</li>
<li><code>std::void_t</code> trick detects valid expressions at compile time</li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename T&gt;
std::enable_if_t&lt;std::is_integral_v&lt;T&gt;, void&gt;
serialize(const T&amp; val, char* buf) {
    // fast binary encoding for integers
}

template&lt;typename T&gt;
std::enable_if_t&lt;std::is_floating_point_v&lt;T&gt;, void&gt;
serialize(const T&amp; val, char* buf) {
    // fixed-point or decimal encoding for floats
}

static_assert(std::is_same_v&lt;decltype(serialize(42, buf)), void&gt;);</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/types/is_same" target="_blank">cppreference — is_same</a>
<a href="https://en.cppreference.com/w/cpp/types/enable_if" target="_blank">cppreference — enable_if</a>
<a href="https://www.learncpp.com/cpp-tutorial/introduction-to-type-traits/" target="_blank">LearnCpp — Type Traits</a>
</div>`
          },
          {
            name: "constexpr, consteval, and if constexpr",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p><code>constexpr</code> functions can be evaluated at compile time or runtime. <code>consteval</code> (C++20) must be evaluated at compile time (immediate functions). <code>if constexpr</code> branches at compile time, eliminating dead code from the instantiation.</p>
<p>Compile-time computation in HFT moves work to build time: lookup tables, protocol field offsets, hash constants, and validation logic with zero runtime cost.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>constexpr</code> — may run at compile time if args are constant expressions</li>
<li><code>consteval</code> — must run at compile time; compile error if called at runtime</li>
<li><code>if constexpr</code> — only the taken branch is instantiated (no runtime branch)</li>
<li><code>constinit</code> — guarantees static initialization (no static init order fiasco)</li>
<li>constexpr stdlib: <code>std::array</code>, <code>std::string_view</code>, algorithms in C++20+</li>
</ul>
<h4>Code Example</h4>
<pre><code>constexpr int64_t pow10(int n) {
    int64_t r = 1;
    for (int i = 0; i &lt; n; ++i) r *= 10;
    return r;
}
constexpr int64_t PRICE_SCALE = pow10(8);  // compile-time

template&lt;typename T&gt;
auto serialize(T val) {
    if constexpr (std::is_integral_v&lt;T&gt;) {
        return encode_varint(val);  // only this branch compiled for int
    } else {
        return encode_double(val);
    }
}

consteval uint32_t hash(const char* s) { /* compile-time FNV */ return 0; }</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/constexpr" target="_blank">cppreference — constexpr</a>
<a href="https://en.cppreference.com/w/cpp/language/if constexpr" target="_blank">cppreference — if constexpr</a>
<a href="https://en.cppreference.com/w/cpp/language/consteval" target="_blank">cppreference — consteval</a>
</div>`
          },
          {
            name: "CRTP",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>The Curiously Recurring Template Pattern (CRTP) has a base class template parameterized by the derived class: <code>template&lt;typename Derived&gt; class Base</code>. The base casts <code>this</code> to <code>Derived*</code> to call derived methods — static polymorphism without vtables.</p>
<p>CRTP is widely used in HFT for mixin-style interfaces (comparable, serializable, printable) with zero virtual dispatch overhead in hot loops.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>class Derived : public Base&lt;Derived&gt;</code> — derived is template arg to base</li>
<li>Base calls <code>static_cast&lt;Derived&amp;&gt;(*this).method()</code> — no vtable</li>
<li>All dispatch resolved at compile time — fully inlinable</li>
<li>Cannot store CRTP types polymorphically (no common base with vtable)</li>
<li>Mixin pattern: multiple CRTP bases provide orthogonal behaviors</li>
</ul>
<h4>Code Example</h4>
<pre><code>template&lt;typename Derived&gt;
class Comparable {
public:
    bool operator&lt;(const Derived&amp; other) const {
        return static_cast&lt;const Derived&amp;&gt;(*this).price()
             &lt; other.price();
    }
};

class Quote : public Comparable&lt;Quote&gt; {
    double price_;
public:
    explicit Quote(double p) : price_(p) {}
    double price() const { return price_; }
};

// Usage: fully inlined, no virtual call
bool cheaper = Quote{100.0} &lt; Quote{101.0};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/language/crtp" target="_blank">cppreference — CRTP</a>
<a href="https://www.learncpp.com/cpp-tutorial/the-curiously-recurring-template-pattern-crtp/" target="_blank">LearnCpp — CRTP</a>
<a href="https://en.wikipedia.org/wiki/Curiously_recurring_template_pattern" target="_blank">Wikipedia — CRTP</a>
</div>`
          }
        ]
      },
      {
        id: "sysbasics",
        name: "System Design\nBasics",
        topics: [
          {
            name: "Design LRU Cache",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>LRU (Least Recently Used) cache evicts the oldest-accessed entry when capacity is exceeded. The classic O(1) design combines a hash map (key → list iterator) with a doubly linked list (access order).</p>
<p>LRU caches appear in trading for quote caches, instrument metadata, and computed greeks — keeping hot instruments in memory while evicting stale ones.</p>
<h4>Key Concepts</h4>
<ul>
<li>Hash map: O(1) lookup by key</li>
<li>Doubly linked list: O(1) move-to-front on access, O(1) eviction from tail</li>
<li>On get/put: move accessed node to front (most recently used)</li>
<li>On insert when full: evict tail node (least recently used)</li>
<li><code>std::list</code> + <code>std::unordered_map&lt;K, list::iterator&gt;</code> is the standard approach</li>
</ul>
<h4>Code Example</h4>
<pre><code>class LRUCache {
    int capacity_;
    std::list&lt;std::pair&lt;int, int&gt;&gt; items_;
    std::unordered_map&lt;int, decltype(items_)::iterator&gt; map_;
public:
    explicit LRUCache(int cap) : capacity_(cap) {}
    int get(int key) {
        auto it = map_.find(key);
        if (it == map_.end()) return -1;
        items_.splice(items_.begin(), items_, it-&gt;second);
        return it-&gt;second-&gt;second;
    }
    void put(int key, int val) {
        if (auto it = map_.find(key); it != map_.end()) {
            it-&gt;second-&gt;second = val;
            items_.splice(items_.begin(), items_, it-&gt;second);
            return;
        }
        if ((int)items_.size() &gt;= capacity_) {
            map_.erase(items_.back().first);
            items_.pop_back();
        }
        items_.push_front({key, val});
        map_[key] = items_.begin();
    }
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/container/list" target="_blank">cppreference — std::list</a>
<a href="https://en.cppreference.com/w/cpp/container/unordered_map" target="_blank">cppreference — unordered_map</a>
<a href="https://en.wikipedia.org/wiki/Cache_replacement_policies#LRU" target="_blank">Wikipedia — LRU Cache</a>
</div>`
          },
          {
            name: "Packed Struct Offset Lookup",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Packed structs remove compiler-inserted padding between fields, producing a dense binary layout for wire protocols. <code>offsetof</code> computes byte offsets at compile time, enabling zero-copy field access in incoming market data buffers.</p>
<p>Exchange binary protocols (ITCH, OUCH, binary FIX) rely on packed layouts with known offsets for nanosecond-level parsing without deserialization.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>__attribute__((packed))</code> (GCC) or <code>#pragma pack(1)</code> (MSVC) removes padding</li>
<li><code>offsetof(Type, field)</code> — compile-time byte offset of a member</li>
<li>Packed structs may cause unaligned access — slower on some architectures</li>
<li><code>static_assert(sizeof(Msg) == expected)</code> validates layout at compile time</li>
<li>Prefer <code>std::bit_cast</code> or memcpy for strict-aliasing-safe reads</li>
</ul>
<h4>Code Example</h4>
<pre><code>struct __attribute__((packed)) TickMsg {
    uint16_t msg_type;
    uint32_t seq_num;
    int64_t  price;
    uint32_t qty;
};

static_assert(sizeof(TickMsg) == 18);
static_assert(offsetof(TickMsg, price) == 6);

void parse(const char* buf) {
    const auto* msg = reinterpret_cast&lt;const TickMsg*&gt;(buf);
    int64_t price = msg-&gt;price;  // direct offset access
    // or: int64_t price; std::memcpy(&amp;price, buf + 6, 8);
}</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/types/offsetof" target="_blank">cppreference — offsetof</a>
<a href="https://gcc.gnu.org/onlinedocs/gcc/Common-Type-Attributes.html" target="_blank">GCC — packed attribute</a>
<a href="https://en.cppreference.com/w/cpp/numeric/bit/bit_cast" target="_blank">cppreference — std::bit_cast</a>
</div>`
          },
          {
            name: "Design LFU Cache",
            difficulty: "Hard",
            content: `<h4>Overview</h4>
<p>LFU (Least Frequently Used) cache evicts the entry accessed fewest times. An O(1) implementation uses a hash map, a frequency map (freq → list of keys), and a key-to-freq map.</p>
<p>LFU suits trading caches where repeatedly accessed instruments (e.g., top-of-book for liquid names) should stay resident, while rarely queried symbols are evicted.</p>
<h4>Key Concepts</h4>
<ul>
<li>Track access frequency per key; evict lowest frequency on overflow</li>
<li><code>key_to_freq</code>: hash map key → current frequency count</li>
<li><code>freq_to_keys</code>: map frequency → list of keys at that frequency</li>
<li>On access: move key from freq list to freq+1 list</li>
<li>Tie-breaking: LRU among keys with same frequency (track insertion order)</li>
</ul>
<h4>Code Example</h4>
<pre><code>class LFUCache {
    int capacity_, min_freq_;
    std::unordered_map&lt;int, int&gt; key_freq_;
    std::unordered_map&lt;int, int&gt; key_val_;
    std::unordered_map&lt;int, std::list&lt;int&gt;::iterator&gt; key_iter_;
    std::unordered_map&lt;int, std::list&lt;int&gt;&gt; freq_keys_;
public:
    int get(int key) {
        if (!key_val_.count(key)) return -1;
        touch(key);
        return key_val_[key];
    }
    void put(int key, int val) {
        if (capacity_ &lt;= 0) return;
        if (key_val_.count(key)) { key_val_[key] = val; touch(key); return; }
        if ((int)key_val_.size() &gt;= capacity_) evict();
        key_val_[key] = val; key_freq_[key] = 1;
        key_iter_[key] = freq_keys_[1].insert(freq_keys_[1].begin(), key);
        min_freq_ = 1;
    }
};</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/Least_frequently_used" target="_blank">Wikipedia — LFU</a>
<a href="https://en.cppreference.com/w/cpp/container/unordered_map" target="_blank">cppreference — unordered_map</a>
<a href="https://en.cppreference.com/w/cpp/container/list" target="_blank">cppreference — std::list</a>
</div>`
          }
        ]
      },
      {
        id: "sysadvanced",
        name: "System Design\nAdvanced",
        topics: [
          {
            name: "Order Book Implementation",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>A limit order book maintains buy and sell orders sorted by price-time priority. Bids are sorted descending (best bid first); asks ascending (best ask first). Matching occurs when bid price ≥ ask price.</p>
<p>Order books are the core data structure of every exchange and trading system. Efficient implementation requires O(1) best bid/ask, O(log n) insertion, and cache-friendly price level storage.</p>
<h4>Key Concepts</h4>
<ul>
<li>Price-time priority: better price first; same price → earlier order first</li>
<li>Bids: max-heap or sorted map descending; Asks: min-heap or sorted map ascending</li>
<li>Each price level holds a FIFO queue of orders at that price</li>
<li>Common structure: <code>map&lt;Price, Level&gt;</code> + <code>unordered_map&lt;OrderId, Location&gt;</code></li>
<li>HOT path: top-of-book access must be O(1) and cache-friendly</li>
</ul>
<h4>Code Example</h4>
<pre><code>struct Order { uint64_t id; int64_t price; int32_t qty; };

class OrderBook {
    std::map&lt;int64_t, std::deque&lt;Order&gt;, std::greater&lt;&gt;&gt; bids_;
    std::map&lt;int64_t, std::deque&lt;Order&gt;&gt; asks_;
public:
    void add(const Order&amp; o, bool is_buy) {
        if (is_buy) bids_[o.price].push_back(o);
        else        asks_[o.price].push_back(o);
    }
    bool match() {
        if (bids_.empty() || asks_.empty()) return false;
        if (bids_.begin()-&gt;first &lt; asks_.begin()-&gt;first) return false;
        // match at ask price, price-time priority
        return true;
    }
    int64_t best_bid() const { return bids_.empty() ? 0 : bids_.begin()-&gt;first; }
    int64_t best_ask() const { return asks_.empty() ? 0 : asks_.begin()-&gt;first; }
};</code></pre>
<div class="resources">
<a href="https://en.wikipedia.org/wiki/order_book" target="_blank">Wikipedia — Order Book</a>
<a href="https://en.cppreference.com/w/cpp/container/map" target="_blank">cppreference — std::map</a>
<a href="https://en.cppreference.com/w/cpp/container/deque" target="_blank">cppreference — std::deque</a>
</div>`
          },
          {
            name: "Content Scheduler",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>A content scheduler dispatches tasks (market data updates, risk checks, report generation) based on priority and deadlines. A priority queue orders tasks by urgency; a timer wheel or min-heap handles deadline-based scheduling.</p>
<p>Trading systems schedule periodic tasks (heartbeat, position reconciliation) alongside event-driven work (tick processing) without blocking the hot path.</p>
<h4>Key Concepts</h4>
<ul>
<li>Priority queue: <code>std::priority_queue</code> with custom comparator</li>
<li>Deadline scheduling: min-heap ordered by next fire time</li>
<li>Separate hot-path event loop from cold-path scheduler thread</li>
<li>Cooperative scheduling: tasks yield after time budget expires</li>
<li>Timer wheel: O(1) amortized insert/fire for coarse-grained timers</li>
</ul>
<h4>Code Example</h4>
<pre><code>struct Task {
    int priority;
    int64_t deadline_ns;
    std::function&lt;void()&gt; fn;
    bool operator&gt;(const Task&amp; o) const {
        return priority &gt; o.priority;  // min-heap by priority
    }
};

class Scheduler {
    std::priority_queue&lt;Task, std::vector&lt;Task&gt;, std::greater&lt;&gt;&gt; pq_;
public:
    void schedule(Task t) { pq_.push(std::move(t)); }
    void run_due(int64_t now_ns) {
        while (!pq_.empty() &amp;&amp; pq_.top().deadline_ns &lt;= now_ns) {
            auto task = pq_.top(); pq_.pop();
            task.fn();
        }
    }
};</code></pre>
<div class="resources">
<a href="https://en.cppreference.com/w/cpp/container/priority_queue" target="_blank">cppreference — priority_queue</a>
<a href="https://en.cppreference.com/w/cpp/utility/functional/function" target="_blank">cppreference — std::function</a>
<a href="https://en.wikipedia.org/wiki/Scheduling_(computing)" target="_blank">Wikipedia — Scheduling</a>
</div>`
          }
        ]
      }
    ],
    connections: [
      { from: "cppfund", to: "multithreading" },
      { from: "cppfund", to: "stlalgo" },
      { from: "cppfund", to: "tplbasics" },
      { from: "multithreading", to: "mtqueues" },
      { from: "stlalgo", to: "queues" },
      { from: "queues", to: "sysbasics" },
      { from: "sysbasics", to: "sysadvanced" },
      { from: "tplbasics", to: "tpladvanced" },
      { from: "stlalgo", to: "mtqueues" }
    ],
    layout: {
      cppfund: { x: 8, y: 50 },
      multithreading: { x: 22, y: 15 },
      stlalgo: { x: 25, y: 50 },
      queues: { x: 40, y: 65 },
      mtqueues: { x: 52, y: 30 },
      tplbasics: { x: 22, y: 85 },
      tpladvanced: { x: 52, y: 85 },
      sysbasics: { x: 55, y: 65 },
      sysadvanced: { x: 72, y: 65 }
    }
  },

  python: {
    title: "Python for Research roadmap",
    totalTopics: 22,
    modules: [
      {
        id: "foundations",
        name: "Foundations",
        topics: [
          {
            name: "Lists, Sets, and Dicts",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Lists, sets, and dictionaries are Python's three core mutable containers. In quantitative research you use them for tick buffers, symbol universes, factor mappings, and fast lookups of metadata. Choosing the right structure affects both readability and asymptotic performance.</p>
<p>List comprehensions and dict/set comprehensions let you express transformations concisely — essential when cleaning market data or building feature dictionaries from raw feeds.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>list</strong> — ordered, O(1) append, O(n) search; use for time-ordered price sequences</li>
<li><strong>set</strong> — unordered unique elements, O(1) membership; ideal for tradable universes and deduplication</li>
<li><strong>dict</strong> — key-value hash map, O(1) lookup; map tickers to sector, beta, or model weights</li>
<li>Comprehensions: <code>[x*2 for x in prices if x &gt; 0]</code> beats manual loops for clarity and speed</li>
<li>Sets support union/intersection for universe filtering; dicts preserve insertion order (Python 3.7+)</li>
</ul>
<h4>Code Example</h4>
<pre><code># Build a sector exposure map from holdings
holdings = [("AAPL", 500), ("MSFT", 300), ("JPM", 200)]
sector_map = {"AAPL": "Tech", "MSFT": "Tech", "JPM": "Finance"}

# Dict comprehension: ticker -&gt; dollar exposure by sector
exposure = {
    t: qty * 150.0  # assume $150/share for demo
    for t, qty in holdings
}
tech_tickers = {t for t, s in sector_map.items() if s == "Tech"}

# List comprehension: filter positive returns
returns = [0.02, -0.01, 0.03, 0.0, -0.005]
winners = [r for r in returns if r &gt; 0]</code></pre>
<div class="resources">
<a href="https://docs.python.org/3/tutorial/datastructures.html" target="_blank">docs.python.org — Data Structures</a>
<a href="https://realpython.com/python-lists-tuples/" target="_blank">Real Python — Lists and Tuples</a>
<a href="https://docs.python.org/3/library/stdtypes.html#set" target="_blank">docs.python.org — set Types</a>
</div>`
          },
          {
            name: "Functions and Decorators",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Functions are first-class objects in Python — you can pass them as arguments, return them from other functions, and store them in data structures. Decorators build on this to wrap functions with cross-cutting behavior like timing, caching, or logging without modifying the core logic.</p>
<p>In research pipelines, decorators cleanly separate concerns: a backtest function stays focused on strategy logic while a <code>@timer</code> or <code>@memoize</code> decorator handles instrumentation.</p>
<h4>Key Concepts</h4>
<ul>
<li>First-class functions: assign, pass, and return functions like any other object</li>
<li>Closures capture variables from enclosing scopes — useful for parameterized filters</li>
<li>Decorator syntax <code>@wrap(fn)</code> is sugar for <code>fn = wrap(fn)</code></li>
<li><code>functools.wraps</code> preserves the original function's name and docstring</li>
<li>Decorators with arguments require an extra nesting level: <code>def retry(n): def decorator(fn): ...</code></li>
</ul>
<h4>Code Example</h4>
<pre><code>import functools
import time

def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = time.perf_counter() - start
        print(f"{func.__name__} took {elapsed:.4f}s")
        return result
    return wrapper

@timer
def compute_sharpe(returns):
    import numpy as np
    r = np.array(returns)
    return (r.mean() / r.std()) * np.sqrt(252)

sharpe = compute_sharpe([0.01, -0.005, 0.02, 0.008])</code></pre>
<div class="resources">
<a href="https://docs.python.org/3/glossary.html#term-decorator" target="_blank">docs.python.org — Decorators</a>
<a href="https://realpython.com/primer-on-python-decorators/" target="_blank">Real Python — Decorators</a>
<a href="https://docs.python.org/3/library/functools.html#functools.wraps" target="_blank">docs.python.org — functools.wraps</a>
</div>`
          },
          {
            name: "Pickling and Serialization",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Serialization converts in-memory Python objects into storable or transmittable byte streams. Pickle is Python-native and preserves arbitrary objects; JSON is portable and human-readable; msgpack offers compact binary encoding for inter-process communication.</p>
<p>Research workflows rely on serialization to checkpoint fitted models, cache expensive factor computations, and share datasets between notebook sessions and batch jobs.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>pickle</code> — serializes almost any Python object; fast but not secure to load untrusted data</li>
<li><code>json</code> — limited to basic types; use for config files and API payloads</li>
<li><code>msgpack</code> — compact binary format, faster than JSON for numeric arrays metadata</li>
<li>For DataFrames and arrays, prefer <code>parquet</code>, <code>np.save</code>, or <code>pd.to_pickle</code> at scale</li>
<li>Never <code>pickle.load</code> from untrusted sources — arbitrary code execution risk</li>
</ul>
<h4>Code Example</h4>
<pre><code>import pickle
import json

# Serialize a fitted model dict
model_state = {"weights": [0.3, 0.5, 0.2], "features": ["mom", "value", "vol"]}

with open("model.pkl", "wb") as f:
    pickle.dump(model_state, f)

# JSON for human-readable config
config = {"lookback": 252, "rebalance": "monthly", "universe": ["SPY", "QQQ"]}
with open("config.json", "w") as f:
    json.dump(config, f, indent=2)

with open("model.pkl", "rb") as f:
    loaded = pickle.load(f)</code></pre>
<div class="resources">
<a href="https://docs.python.org/3/library/pickle.html" target="_blank">docs.python.org — pickle</a>
<a href="https://docs.python.org/3/library/json.html" target="_blank">docs.python.org — json</a>
<a href="https://realpython.com/python-pickle-module/" target="_blank">Real Python — Pickle</a>
</div>`
          },
          {
            name: "Classes and Objects",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Classes bundle data and behavior into reusable templates. In quant research, they model domain concepts like portfolios, signals, and backtest configurations. Python's dunder methods let you define intuitive interfaces — e.g., <code>portfolio + other</code> for merging holdings.</p>
<p><code>dataclasses</code> (Python 3.7+) reduce boilerplate for data-holding classes, which are ubiquitous in research code for typed parameter structs and result containers.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>__init__</code> initializes instance state; <code>self</code> refers to the current instance</li>
<li>Dunder methods: <code>__repr__</code>, <code>__len__</code>, <code>__getitem__</code> enable Pythonic interfaces</li>
<li><code>@dataclass</code> auto-generates <code>__init__</code>, <code>__repr__</code>, and comparison methods</li>
<li>Inheritance shares behavior; composition (has-a) is often preferred over deep hierarchies</li>
<li><code>__slots__</code> reduces memory for large numbers of lightweight objects (e.g., ticks)</li>
</ul>
<h4>Code Example</h4>
<pre><code>from dataclasses import dataclass
from typing import Dict

@dataclass
class Position:
    ticker: str
    shares: int
    avg_price: float

    @property
    def market_value(self) -&gt; float:
        return self.shares * self.avg_price

class Portfolio:
    def __init__(self):
        self._holdings: Dict[str, Position] = {}

    def add(self, pos: Position):
        self._holdings[pos.ticker] = pos

    def total_value(self) -&gt; float:
        return sum(p.market_value for p in self._holdings.values())

pf = Portfolio()
pf.add(Position("AAPL", 100, 175.50))
print(pf.total_value())  # 17550.0</code></pre>
<div class="resources">
<a href="https://docs.python.org/3/tutorial/classes.html" target="_blank">docs.python.org — Classes</a>
<a href="https://docs.python.org/3/library/dataclasses.html" target="_blank">docs.python.org — dataclasses</a>
<a href="https://realpython.com/python-data-classes/" target="_blank">Real Python — Data Classes</a>
</div>`
          },
          {
            name: "Generators and Iterators",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Generators produce values lazily using <code>yield</code>, consuming minimal memory when processing large datasets like tick files or multi-year price histories. Iterator protocol (<code>__iter__</code>/<code>__next__</code>) underpins for-loops and generator expressions.</p>
<p>The <code>itertools</code> module provides combinatorial and sliding-window utilities — invaluable for rolling calculations and pairwise comparisons in factor research.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>yield</code> pauses execution and returns a value; resumes on next call</li>
<li>Generator expressions: <code>(x**2 for x in range(10))</code> — lazy, memory-efficient</li>
<li><code>itertools.islice</code>, <code>pairwise</code>, <code>accumulate</code> replace manual index loops</li>
<li>Generators are single-pass — iterate once unless you recreate them</li>
<li>Use generators for streaming data pipelines instead of loading everything into RAM</li>
</ul>
<h4>Code Example</h4>
<pre><code>import itertools

def rolling_window(iterable, n):
    """Yield sliding windows of size n."""
    it = iter(iterable)
    window = list(itertools.islice(it, n))
    if len(window) == n:
        yield tuple(window)
    for item in it:
        window = window[1:] + [item]
        yield tuple(window)

prices = [100, 101, 99, 102, 105, 103]
for window in rolling_window(prices, 3):
    avg = sum(window) / 3
    print(f"{window} -&gt; SMA={avg:.2f}")

# Generator expression: lazy filter
positive = (r for r in [-0.01, 0.02, 0.03, -0.005] if r &gt; 0)</code></pre>
<div class="resources">
<a href="https://docs.python.org/3/howto/functional.html#generators" target="_blank">docs.python.org — Generators</a>
<a href="https://docs.python.org/3/library/itertools.html" target="_blank">docs.python.org — itertools</a>
<a href="https://realpython.com/introduction-to-python-generators/" target="_blank">Real Python — Generators</a>
</div>`
          },
          {
            name: "Context Managers",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Context managers guarantee setup and teardown around a code block — most commonly opening and closing files or database connections. The <code>with</code> statement calls <code>__enter__</code> on entry and <code>__exit__</code> on exit, even if an exception occurs.</p>
<p>Research scripts benefit from context managers for reproducible experiment logging, temporary directory cleanup, and safe HDF5/Parquet file access.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>with open("data.csv") as f:</code> ensures the file is closed automatically</li>
<li><code>__enter__</code> returns the managed resource; <code>__exit__</code> handles cleanup</li>
<li><code>contextlib.contextmanager</code> turns a generator with one <code>yield</code> into a context manager</li>
<li><code>contextlib.suppress</code> and <code>ExitStack</code> compose multiple managers cleanly</li>
<li>Custom managers are ideal for timing blocks, acquiring locks, or setting random seeds</li>
</ul>
<h4>Code Example</h4>
<pre><code>import time
from contextlib import contextmanager

@contextmanager
def timer(label="block"):
    start = time.perf_counter()
    yield
    elapsed = time.perf_counter() - start
    print(f"{label}: {elapsed:.4f}s")

class DatabaseConnection:
    def __enter__(self):
        print("Connecting to market data DB...")
        return self  # return connection handle

    def __exit__(self, exc_type, exc_val, exc_tb):
        print("Closing connection.")
        return False  # don't suppress exceptions

with timer("factor_load"):
    # simulate expensive factor computation
    data = [i ** 2 for i in range(1_000_000)]

with DatabaseConnection() as db:
    pass  # query data safely</code></pre>
<div class="resources">
<a href="https://docs.python.org/3/reference/datamodel.html#context-managers" target="_blank">docs.python.org — Context Managers</a>
<a href="https://docs.python.org/3/library/contextlib.html" target="_blank">docs.python.org — contextlib</a>
<a href="https://realpython.com/python-with-statement/" target="_blank">Real Python — with Statement</a>
</div>`
          },
          {
            name: "Multiprocessing and Threading",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Python's Global Interpreter Lock (GIL) allows only one thread to execute Python bytecode at a time, limiting CPU-bound parallelism with threads. For compute-heavy research — Monte Carlo simulations, walk-forward optimization, or parallel backtests — use <code>multiprocessing</code> or <code>concurrent.futures</code>.</p>
<p>Threading still excels for I/O-bound tasks like downloading market data from multiple APIs simultaneously.</p>
<h4>Key Concepts</h4>
<ul>
<li><strong>GIL</strong> — one bytecode thread at a time; threads won't speed up CPU-bound pure Python</li>
<li><code>threading</code> — good for I/O parallelism (network, disk); shared memory with locks</li>
<li><code>multiprocessing.Pool</code> — fork separate processes, bypass GIL for CPU work</li>
<li><code>concurrent.futures.ProcessPoolExecutor</code> — high-level API for map/submit patterns</li>
<li>Prefer NumPy vectorization first; parallelize only when single-process code is proven slow</li>
</ul>
<h4>Code Example</h4>
<pre><code>from concurrent.futures import ProcessPoolExecutor
import numpy as np

def simulate_path(seed, n_days=252):
    rng = np.random.default_rng(seed)
    returns = rng.normal(0.0005, 0.02, n_days)
    return np.prod(1 + returns) - 1  # total return

# Parallel Monte Carlo: 1000 paths across workers
with ProcessPoolExecutor(max_workers=4) as executor:
    results = list(executor.map(simulate_path, range(1000)))

print(f"Mean return: {np.mean(results):.4f}")
print(f"5th percentile: {np.percentile(results, 5):.4f}")</code></pre>
<div class="resources">
<a href="https://docs.python.org/3/library/multiprocessing.html" target="_blank">docs.python.org — multiprocessing</a>
<a href="https://docs.python.org/3/library/concurrent.futures.html" target="_blank">docs.python.org — concurrent.futures</a>
<a href="https://realpython.com/python-concurrency/" target="_blank">Real Python — Concurrency</a>
</div>`
          }
        ]
      },
      {
        id: "numpy",
        name: "Numpy Essentials",
        topics: [
          {
            name: "Array Creation and Manipulation",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>NumPy <code>ndarray</code> is the foundational container for numerical computing in Python. Unlike Python lists, arrays store homogeneous typed data in contiguous memory, enabling vectorized C-level operations. Nearly every quant library — pandas, scikit-learn, TensorFlow — builds on NumPy arrays.</p>
<p>Mastering array creation, reshaping, and slicing is the first step toward replacing slow Python loops with fast vectorized computations on price matrices and factor panels.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>np.array()</code> creates arrays from lists; <code>np.arange</code> and <code>np.linspace</code> generate sequences</li>
<li><code>reshape</code> changes dimensions without copying data (when possible); <code>-1</code> infers a dimension</li>
<li>Slicing <code>arr[start:stop:step]</code> creates views, not copies — mutating a slice affects the original</li>
<li><code>dtype</code> controls precision: <code>float64</code> default, <code>float32</code> halves memory for large panels</li>
<li><code>np.zeros</code>, <code>np.ones</code>, <code>np.empty</code> pre-allocate arrays for accumulation</li>
</ul>
<h4>Code Example</h4>
<pre><code>import numpy as np

# Daily returns for 3 assets over 5 days
returns = np.array([
    [0.01, -0.005, 0.02],
    [0.02,  0.01,  -0.01],
    [-0.01, 0.02,  0.005],
    [0.005, -0.02, 0.01],
    [0.03,  0.005, -0.005]
])

# Reshape to (15,) or extract one asset column
asset_0 = returns[:, 0]
cumulative = np.cumprod(1 + asset_0)  # growth of $1

# Create evenly spaced stress-test rates
rates = np.linspace(-0.05, 0.05, 11)
print(f"Shape: {returns.shape}, Cumulative: {cumulative[-1]:.4f}")</code></pre>
<div class="resources">
<a href="https://numpy.org/doc/stable/user/quickstart.html" target="_blank">NumPy — Quickstart</a>
<a href="https://numpy.org/doc/stable/reference/generated/numpy.array.html" target="_blank">numpy.array</a>
<a href="https://realpython.com/numpy-array-programming/" target="_blank">Real Python — NumPy Arrays</a>
</div>`
          },
          {
            name: "Broadcasting and Vectorized Operations",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Broadcasting lets NumPy operate on arrays of different shapes by virtually expanding dimensions — eliminating explicit loops. Universal functions (ufuncs) apply element-wise operations in compiled C code, often 10–100× faster than equivalent Python loops.</p>
<p>Vectorization is the single most impactful performance pattern in quant research: compute z-scores across an entire factor panel, apply masks to returns, or normalize weights in one expression.</p>
<h4>Key Concepts</h4>
<ul>
<li>Broadcasting rules: align trailing dimensions; size-1 dimensions stretch to match</li>
<li>Ufuncs: <code>np.add</code>, <code>np.exp</code>, <code>np.log</code>, <code>np.maximum</code> — element-wise on arrays</li>
<li>Boolean masking: <code>returns[returns &lt; 0]</code> filters without loops</li>
<li><code>np.where(cond, x, y)</code> is vectorized if-else — great for signal generation</li>
<li>Avoid <code>for</code> loops over rows; think in whole-array operations first</li>
</ul>
<h4>Code Example</h4>
<pre><code>import numpy as np

# 5 days x 3 assets return matrix
returns = np.random.randn(5, 3) * 0.02

# Broadcast: subtract mean from each asset (column-wise)
demeaned = returns - returns.mean(axis=0)

# Z-score each column vectorized
z_scores = (returns - returns.mean(axis=0)) / returns.std(axis=0)

# Vectorized signal: long if z &gt; 1, short if z &lt; -1, else flat
signals = np.where(z_scores &gt; 1, 1, np.where(z_scores &lt; -1, -1, 0))

# Clip portfolio weights to [-0.05, 0.05]
weights = np.clip(signals * 0.02, -0.05, 0.05)</code></pre>
<div class="resources">
<a href="https://numpy.org/doc/stable/user/basics.broadcasting.html" target="_blank">NumPy — Broadcasting</a>
<a href="https://numpy.org/doc/stable/reference/ufuncs.html" target="_blank">NumPy — Universal Functions</a>
<a href="https://realpython.com/numpy-scipy-pandas-vectorization/" target="_blank">Real Python — Vectorization</a>
</div>`
          },
          {
            name: "Linear Algebra with NumPy",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Linear algebra underpins portfolio optimization, factor models, PCA, and risk decomposition. NumPy's <code>linalg</code> module wraps LAPACK routines for matrix decomposition, solving linear systems, and computing eigenvalues — all essential quant toolkit operations.</p>
<p>Whether estimating betas via least squares, building a covariance matrix, or running PCA on return panels, <code>np.linalg</code> provides the primitives.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>np.dot</code> / <code>@</code> operator — matrix multiplication; <code>*</code> is element-wise</li>
<li><code>np.linalg.lstsq</code> — least-squares regression (beta estimation)</li>
<li><code>np.linalg.eig</code> — eigenvalues/eigenvectors for PCA and factor analysis</li>
<li><code>np.linalg.inv</code> and <code>solve</code> — invert or solve Ax=b; prefer <code>solve</code> for stability</li>
<li>Covariance: <code>np.cov(returns.T)</code> for asset covariance matrix from return series</li>
</ul>
<h4>Code Example</h4>
<pre><code>import numpy as np

# Asset returns: rows=days, cols=assets
np.random.seed(42)
returns = np.random.randn(252, 4) * 0.01
market = returns.mean(axis=1)  # proxy market factor

# OLS beta: market ~ each asset
X = np.column_stack([np.ones(len(market)), market])
betas = []
for i in range(returns.shape[1]):
    coef, _, _, _ = np.linalg.lstsq(X, returns[:, i], rcond=None)
    betas.append(coef[1])

# Covariance and correlation matrices
cov = np.cov(returns.T)
corr = cov / np.outer(np.sqrt(np.diag(cov)), np.sqrt(np.diag(cov)))
print(f"Betas: {np.round(betas, 3)}")</code></pre>
<div class="resources">
<a href="https://numpy.org/doc/stable/reference/routines.linalg.html" target="_blank">NumPy — Linear Algebra</a>
<a href="https://numpy.org/doc/stable/reference/generated/numpy.linalg.lstsq.html" target="_blank">numpy.linalg.lstsq</a>
<a href="https://realpython.com/python-numpy-dot-product/" target="_blank">Real Python — Dot Product</a>
</div>`
          }
        ]
      },
      {
        id: "pandas",
        name: "Pandas",
        topics: [
          {
            name: "Introduction to Pandas",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Pandas provides labeled tabular data structures built on NumPy. A <code>Series</code> is a 1D labeled array; a <code>DataFrame</code> is a 2D table with row and column indexes. For quant research, DataFrames are the default container for OHLCV data, factor panels, and backtest results.</p>
<p>The <code>Index</code> object enables alignment by label — when you add two Series with different dates, pandas automatically matches on the shared index.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>pd.Series(data, index=...)</code> — 1D labeled data; <code>pd.DataFrame</code> — 2D table</li>
<li>Read CSV/Parquet: <code>pd.read_csv</code>, <code>pd.read_parquet</code> for market data ingestion</li>
<li><code>.head()</code>, <code>.describe()</code>, <code>.info()</code> for quick exploration</li>
<li>Alignment: operations on matching indexes produce NaN where labels don't overlap</li>
<li>Column types matter: parse dates on load with <code>parse_dates</code> for time series work</li>
</ul>
<h4>Code Example</h4>
<pre><code>import pandas as pd
import numpy as np

dates = pd.date_range("2024-01-01", periods=5, freq="B")
df = pd.DataFrame({
    "open":  [100, 101, 99, 102, 103],
    "high":  [102, 103, 101, 104, 105],
    "low":   [99, 100, 98, 101, 102],
    "close": [101, 99, 102, 103, 104],
    "volume": [1e6, 1.2e6, 0.9e6, 1.1e6, 1.3e6]
}, index=dates)
df.index.name = "date"

# Basic derived column
df["return"] = df["close"].pct_change()
print(df[["close", "return"]].head())</code></pre>
<div class="resources">
<a href="https://pandas.pydata.org/docs/getting_started/index.html" target="_blank">pandas — Getting Started</a>
<a href="https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.html" target="_blank">pandas.DataFrame</a>
<a href="https://realpython.com/pandas-python-explore-dataset/" target="_blank">Real Python — Pandas</a>
</div>`
          },
          {
            name: "Indexing, Selection, and Assignment",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>Pandas offers powerful label-based (<code>loc</code>) and integer-based (<code>iloc</code>) indexing. Boolean indexing filters rows by condition — the idiomatic way to select earnings dates, high-volatility regimes, or universe members in research pipelines.</p>
<p>Understanding view vs. copy semantics prevents the dreaded <code>SettingWithCopyWarning</code> when assigning values to filtered subsets.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>loc[row_label, col_label]</code> — label-based; <code>iloc[row_int, col_int]</code> — position-based</li>
<li>Boolean indexing: <code>df[df["volume"] &gt; 1e6]</code> filters rows by condition</li>
<li><code>df.loc[mask, "col"] = value</code> — safe assignment on filtered rows</li>
<li><code>df.query("close &gt; 100 and volume &gt; 1e6")</code> — readable filter syntax</li>
<li>Chained indexing <code>df[mask]["col"] = x</code> may fail silently — use <code>.loc</code> instead</li>
</ul>
<h4>Code Example</h4>
<pre><code>import pandas as pd

df = pd.DataFrame({
    "ticker": ["AAPL", "MSFT", "AAPL", "GOOG"],
    "date": pd.to_datetime(["2024-01-02", "2024-01-02", "2024-01-03", "2024-01-03"]),
    "close": [185.0, 375.0, 186.5, 140.0],
    "volume": [50e6, 20e6, 45e6, 10e6]
})

# Boolean filter: high-volume AAPL trades
mask = (df["ticker"] == "AAPL") &amp; (df["volume"] &gt; 40e6)
high_vol_aapl = df.loc[mask]

# Assign a new column conditionally
df.loc[df["close"] &gt; 200, "cap_bucket"] = "large"
df.loc[df["close"] &lt;= 200, "cap_bucket"] = "mid"

# iloc: first 2 rows, close and volume columns
subset = df.iloc[:2, [2, 3]]</code></pre>
<div class="resources">
<a href="https://pandas.pydata.org/docs/user_guide/indexing.html" target="_blank">pandas — Indexing</a>
<a href="https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.loc.html" target="_blank">pandas.DataFrame.loc</a>
<a href="https://realpython.com/pandas-set-index-select-columns/" target="_blank">Real Python — Pandas Indexing</a>
</div>`
          },
          {
            name: "GroupBy, Pivot, and Melt",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>GroupBy splits a DataFrame into groups (by ticker, sector, or date), applies a function, and combines results — the pandas equivalent of SQL <code>GROUP BY</code>. Pivot tables reshape long data to wide factor panels; melt/stack/unstack convert between long and wide formats.</p>
<p>These operations are central to factor research: compute sector-neutral returns, build cross-sectional z-scores, or reshape signal panels for backtesting engines.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>df.groupby("ticker")["return"].mean()</code> — split-apply-combine pattern</li>
<li><code>.agg({"col": ["mean", "std"]})</code> — multiple aggregations at once</li>
<li><code>pivot_table</code> — spreadsheet-style summary; handles duplicates with <code>aggfunc</code></li>
<li><code>melt</code> — wide to long; <code>pivot</code> — long to wide on explicit index/columns</li>
<li><code>stack</code>/<code>unstack</code> — pivot on MultiIndex levels</li>
</ul>
<h4>Code Example</h4>
<pre><code>import pandas as pd

df = pd.DataFrame({
    "date": ["2024-01-02"]*3 + ["2024-01-03"]*3,
    "ticker": ["AAPL", "MSFT", "JPM"] * 2,
    "sector": ["Tech", "Tech", "Finance"] * 2,
    "return": [0.01, 0.02, -0.005, 0.005, -0.01, 0.008]
})

# Sector-level average return per day
sector_ret = df.groupby(["date", "sector"])["return"].mean()

# Pivot: dates as rows, tickers as columns
panel = df.pivot(index="date", columns="ticker", values="return")

# Cross-sectional demean per date
df["cs_demean"] = df.groupby("date")["return"].transform(lambda x: x - x.mean())</code></pre>
<div class="resources">
<a href="https://pandas.pydata.org/docs/user_guide/groupby.html" target="_blank">pandas — GroupBy</a>
<a href="https://pandas.pydata.org/docs/reference/api/pandas.pivot_table.html" target="_blank">pandas.pivot_table</a>
<a href="https://realpython.com/pandas-groupby/" target="_blank">Real Python — GroupBy</a>
</div>`
          },
          {
            name: "Time Series Operations",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Pandas <code>DatetimeIndex</code> provides first-class time series support: resampling to different frequencies, rolling window calculations, and lag/shift operations. These are the building blocks of momentum signals, moving-average crossovers, and volatility estimators.</p>
<p>Always set a sorted DatetimeIndex for time series work; many operations assume monotonically increasing timestamps.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>pd.to_datetime</code> and <code>pd.date_range</code> create DatetimeIndex objects</li>
<li><code>resample("M")</code> — aggregate to month-end; <code>.last()</code>, <code>.mean()</code> for OHLCV</li>
<li><code>rolling(window=20).mean()</code> — simple moving average; <code>.std()</code> for volatility</li>
<li><code>shift(1)</code> — lag by one period; avoids look-ahead bias in signal construction</li>
<li>Business day offsets: <code>pd.offsets.BDay(1)</code> for trading-day-aware date math</li>
</ul>
<h4>Code Example</h4>
<pre><code>import pandas as pd

dates = pd.date_range("2024-01-01", periods=60, freq="B")
prices = pd.Series(
    100 + pd.Series(range(60)).cumsum() * 0.1,
    index=dates, name="close"
)

# Rolling 20-day SMA and volatility (annualized)
sma_20 = prices.rolling(20).mean()
vol_20 = prices.pct_change().rolling(20).std() * (252 ** 0.5)

# Lagged return — safe for next-day signal (no look-ahead)
returns = prices.pct_change()
signal = (prices &gt; sma_20).shift(1)  # signal known at open

# Resample daily prices to monthly last
monthly = prices.resample("ME").last()</code></pre>
<div class="resources">
<a href="https://pandas.pydata.org/docs/user_guide/timeseries.html" target="_blank">pandas — Time Series</a>
<a href="https://pandas.pydata.org/docs/reference/api/pandas.Series.rolling.html" target="_blank">pandas.Series.rolling</a>
<a href="https://realpython.com/pandas-time-series/" target="_blank">Real Python — Time Series</a>
</div>`
          },
          {
            name: "Joins and Merges at Scale",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Combining datasets — prices with fundamentals, signals with execution data — is a daily research task. <code>merge</code> provides SQL-style joins on keys; <code>concat</code> stacks DataFrames vertically or horizontally. Performance matters at scale: use sorted merges, appropriate join types, and avoid cartesian products.</p>
<p>Misaligned merges are a common source of silent bugs in backtests — always validate row counts and check for duplicate keys before joining.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>pd.merge(left, right, on="ticker", how="inner")</code> — SQL-style join</li>
<li>Join types: inner, left, right, outer — choose based on universe requirements</li>
<li><code>pd.concat([df1, df2], axis=0)</code> stacks rows; <code>axis=1</code> adds columns side-by-side</li>
<li><code>merge_asof</code> — nearest-key join for irregular timestamps (e.g., prices + events)</li>
<li>At scale: filter before merge, use categorical dtypes, prefer Parquet for I/O</li>
</ul>
<h4>Code Example</h4>
<pre><code>import pandas as pd

prices = pd.DataFrame({
    "ticker": ["AAPL", "MSFT", "GOOG"],
    "close": [185.0, 375.0, 140.0]
})

fundamentals = pd.DataFrame({
    "ticker": ["AAPL", "MSFT", "AMZN"],
    "pe_ratio": [28.5, 35.2, 60.1],
    "sector": ["Tech", "Tech", "Consumer"]
})

# Inner join: only tickers in both datasets
merged = pd.merge(prices, fundamentals, on="ticker", how="inner")

# Left join: keep full price universe, NaN where fundamentals missing
full = pd.merge(prices, fundamentals, on="ticker", how="left")

# Validate: check for duplicate keys before merging
assert not prices["ticker"].duplicated().any()</code></pre>
<div class="resources">
<a href="https://pandas.pydata.org/docs/user_guide/merging.html" target="_blank">pandas — Merge</a>
<a href="https://pandas.pydata.org/docs/reference/api/pandas.merge_asof.html" target="_blank">pandas.merge_asof</a>
<a href="https://realpython.com/pandas-merge-join-and-concat/" target="_blank">Real Python — Merge &amp; Join</a>
</div>`
          }
        ]
      },
      {
        id: "vectorization",
        name: "Vectorization &\nPerformance",
        topics: [
          {
            name: "CPython Interpreter & Loop Performance",
            difficulty: "Easy",
            content: `<h4>Overview</h4>
<p>CPython executes bytecode in a tight interpreter loop, with per-operation type checking and dynamic dispatch. A Python <code>for</code> loop over millions of elements incurs this overhead on every iteration — orders of magnitude slower than equivalent C or NumPy code.</p>
<p>Understanding why loops are slow motivates the vectorization and JIT strategies covered later in this track. Profile before optimizing: <code>%timeit</code> in Jupyter quickly reveals bottlenecks.</p>
<h4>Key Concepts</h4>
<ul>
<li>CPython compiles source to bytecode; the eval loop dispatches one opcode at a time</li>
<li>Dynamic typing: every operation checks types at runtime — no static specialization</li>
<li>Object overhead: Python ints/floats are heap-allocated PyObjects, not raw machine words</li>
<li>Bytecode inspection: <code>import dis; dis.dis(func)</code> reveals what the interpreter runs</li>
<li>Rule of thumb: if the inner loop runs millions of times, it must not be pure Python</li>
</ul>
<h4>Code Example</h4>
<pre><code>import dis
import numpy as np
import time

def sum_loop(arr):
    total = 0.0
    for x in arr:
        total += x
    return total

def sum_numpy(arr):
    return np.sum(arr)

data = np.random.randn(1_000_000)

# Pure Python loop on list — very slow
py_list = data.tolist()
t0 = time.perf_counter()
sum_loop(py_list)
print(f"Python loop: {time.perf_counter() - t0:.4f}s")

# NumPy vectorized — fast
t0 = time.perf_counter()
sum_numpy(data)
print(f"NumPy sum:  {time.perf_counter() - t0:.4f}s")

dis.dis(sum_loop)  # inspect bytecode</code></pre>
<div class="resources">
<a href="https://docs.python.org/3/library/dis.html" target="_blank">docs.python.org — dis</a>
<a href="https://realpython.com/python-profiling/" target="_blank">Real Python — Profiling</a>
<a href="https://docs.python.org/3/glossary.html#term-bytecode" target="_blank">docs.python.org — Bytecode</a>
</div>`
          },
          {
            name: "Vectorization Patterns",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Vectorization replaces explicit Python loops with array-level operations that execute in compiled C/Fortran backends. The pattern applies across NumPy, pandas, and library-specific APIs — transforming row-by-row backtest logic into column-wise panel operations.</p>
<p>Common recipes include using <code>np.where</code> instead of if-else loops, <code>pd.rolling</code> instead of manual window iteration, and broadcasting instead of nested loops over assets and dates.</p>
<h4>Key Concepts</h4>
<ul>
<li>Identify the inner loop: if it iterates over rows or elements, look for a vectorized equivalent</li>
<li>NumPy ufuncs and broadcasting handle element-wise and cross-sectional math</li>
<li>pandas <code>.apply</code> is still row-by-row Python — prefer built-in vectorized methods</li>
<li><code>np.vectorize</code> is a convenience wrapper, not a true performance fix</li>
<li>Accumulation patterns: <code>np.cumsum</code>, <code>np.cumprod</code>, <code>pd.expanding</code>, <code>pd.rolling</code></li>
</ul>
<h4>Code Example</h4>
<pre><code>import numpy as np
import pandas as pd

# SLOW: loop-based max drawdown
def max_dd_loop(prices):
    peak, max_dd = prices[0], 0.0
    for p in prices:
        peak = max(peak, p)
        max_dd = max(max_dd, (peak - p) / peak)
    return max_dd

# FAST: vectorized max drawdown
def max_dd_vec(prices):
    prices = np.asarray(prices)
    running_max = np.maximum.accumulate(prices)
    drawdowns = (running_max - prices) / running_max
    return drawdowns.max()

np.random.seed(0)
prices = 100 * np.cumprod(1 + np.random.randn(10_000) * 0.01)
print(f"Loop: {max_dd_loop(prices):.4f}")
print(f"Vec:  {max_dd_vec(prices):.4f}")</code></pre>
<div class="resources">
<a href="https://numpy.org/doc/stable/user/whatisnumpy.html" target="_blank">NumPy — Why NumPy</a>
<a href="https://pandas.pydata.org/docs/user_guide/enhancingperf.html" target="_blank">pandas — Enhancing Performance</a>
<a href="https://realpython.com/numpy-scipy-pandas-vectorization/" target="_blank">Real Python — Vectorization</a>
</div>`
          },
          {
            name: "Numba JIT Compilation",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Numba is a just-in-time compiler that translates Python functions to optimized machine code via LLVM. Decorate hot loops with <code>@njit</code> to get near-C performance while keeping Python syntax — ideal for custom indicators, Monte Carlo paths, or backtest inner loops that don't map cleanly to NumPy.</p>
<p><code>nopython=True</code> mode (aliased by <code>@njit</code>) avoids the Python object layer entirely. Add <code>parallel=True</code> for automatic loop parallelization with <code>prange</code>.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>@njit</code> — compile to native code; first call is slow (compilation), subsequent calls are fast</li>
<li><code>nopython=True</code> required for real speedups; falls back to object mode if it fails</li>
<li>Supported types: NumPy arrays, scalars, tuples — not arbitrary Python objects or pandas DataFrames</li>
<li><code>prange</code> with <code>parallel=True</code> distributes loop iterations across cores</li>
<li>Use Numba when vectorization isn't possible; always benchmark against NumPy first</li>
</ul>
<h4>Code Example</h4>
<pre><code>import numpy as np
from numba import njit, prange

@njit
def ewma(arr, alpha):
    """Exponentially weighted moving average."""
    out = np.empty_like(arr)
    out[0] = arr[0]
    for i in range(1, len(arr)):
        out[i] = alpha * arr[i] + (1 - alpha) * out[i - 1]
    return out

@njit(parallel=True)
def monte_carlo_var(n_paths, n_days, mu, sigma, alpha=0.05):
    results = np.empty(n_paths)
    for i in prange(n_paths):
        rng = np.random.randn(n_days)
        ret = np.prod(1 + mu + sigma * rng) - 1
        results[i] = ret
    return np.percentile(results, alpha * 100)

prices = np.random.randn(10_000) * 0.01 + 100
smoothed = ewma(prices, 0.1)
var_5 = monte_carlo_var(10_000, 252, 0.0003, 0.015)</code></pre>
<div class="resources">
<a href="https://numba.readthedocs.io/en/stable/user/5minguide.html" target="_blank">Numba — 5 Minute Guide</a>
<a href="https://numba.readthedocs.io/en/stable/user/parallel.html" target="_blank">Numba — Parallel</a>
<a href="https://realpython.com/python-numba/" target="_blank">Real Python — Numba</a>
</div>`
          }
        ]
      },
      {
        id: "analytics",
        name: "Analytics and ML\nLibraries",
        topics: [
          {
            name: "TA-Lib Technical Indicators",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>TA-Lib (Technical Analysis Library) provides 150+ battle-tested indicators — moving averages, RSI, MACD, Bollinger Bands — implemented in C with Python bindings. It is the standard choice for computing technical features in systematic trading research.</p>
<p>Functions accept NumPy arrays of OHLCV data and return arrays of the same length (with NaN warm-up periods). Always align indicator output with price data and account for look-ahead when using signals for backtesting.</p>
<h4>Key Concepts</h4>
<ul>
<li>Install: <code>pip install TA-Lib</code> (requires C library: <code>libta-lib</code>)</li>
<li>Input: <code>close</code>, <code>high</code>, <code>low</code>, <code>volume</code> as float64 NumPy arrays</li>
<li><code>talib.SMA</code>, <code>talib.EMA</code> — trend; <code>talib.RSI</code> — momentum oscillator</li>
<li><code>talib.MACD</code> returns three arrays: MACD line, signal, histogram</li>
<li><code>talib.BBANDS</code> returns upper, middle, lower bands for mean-reversion signals</li>
</ul>
<h4>Code Example</h4>
<pre><code>import numpy as np
import talib

np.random.seed(42)
n = 200
close = 100 + np.cumsum(np.random.randn(n) * 0.5)
high = close + np.abs(np.random.randn(n) * 0.3)
low = close - np.abs(np.random.randn(n) * 0.3)

# Moving averages
sma_20 = talib.SMA(close, timeperiod=20)
ema_12 = talib.EMA(close, timeperiod=12)

# Momentum and volatility
rsi_14 = talib.RSI(close, timeperiod=14)
macd, signal, hist = talib.MACD(close, fastperiod=12, slowperiod=26, signalperiod=9)
upper, mid, lower = talib.BBANDS(close, timeperiod=20, nbdevup=2, nbdevdn=2)

print(f"Latest RSI: {rsi_14[-1]:.2f}")</code></pre>
<div class="resources">
<a href="https://ta-lib.org/function.html" target="_blank">TA-Lib — Function List</a>
<a href="https://github.com/TA-Lib/ta-lib-python" target="_blank">TA-Lib Python Bindings</a>
<a href="https://mrjbq7.github.io/ta-lib/funcs.html" target="_blank">TA-Lib Python Docs</a>
</div>`
          },
          {
            name: "Scikit-Learn",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>Scikit-learn is the standard Python library for classical machine learning — regression, classification, clustering, and preprocessing. In quant research it powers factor return prediction, regime classification, and cross-validated model selection for alpha signals.</p>
<p>Pipelines chain preprocessing and modeling steps into reproducible workflows. Always use train/test splits or time-series cross-validation to avoid overfitting and look-ahead bias.</p>
<h4>Key Concepts</h4>
<ul>
<li><code>train_test_split</code> — random split; use <code>TimeSeriesSplit</code> for financial data</li>
<li>Preprocessing: <code>StandardScaler</code>, <code>RobustScaler</code> for feature normalization</li>
<li>Models: <code>LinearRegression</code>, <code>Ridge</code>, <code>RandomForestClassifier</code>, <code>GradientBoosting</code></li>
<li><code>Pipeline</code> chains steps: <code>Pipeline([("scaler", StandardScaler()), ("model", Ridge())])</code></li>
<li><code>cross_val_score</code> and <code>GridSearchCV</code> for hyperparameter tuning with CV</li>
</ul>
<h4>Code Example</h4>
<pre><code>import numpy as np
from sklearn.model_selection import TimeSeriesSplit, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import Ridge
from sklearn.pipeline import Pipeline

np.random.seed(0)
n = 500
X = np.random.randn(n, 5)   # 5 factor exposures
y = X @ np.array([0.3, -0.1, 0.2, 0.05, -0.15]) + np.random.randn(n) * 0.1

pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("model", Ridge(alpha=1.0))
])

tscv = TimeSeriesSplit(n_splits=5)
scores = cross_val_score(pipe, X, y, cv=tscv, scoring="r2")
print(f"CV R²: {scores.mean():.3f} ± {scores.std():.3f}")

pipe.fit(X, y)
print(f"Coefficients: {pipe.named_steps['model'].coef_}")</code></pre>
<div class="resources">
<a href="https://scikit-learn.org/stable/getting_started.html" target="_blank">scikit-learn — Getting Started</a>
<a href="https://scikit-learn.org/stable/modules/generated/sklearn.pipeline.Pipeline.html" target="_blank">sklearn.Pipeline</a>
<a href="https://realpython.com/python-scikit-learn/" target="_blank">Real Python — scikit-learn</a>
</div>`
          },
          {
            name: "TensorFlow Basics",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>TensorFlow is Google's deep learning framework. The Keras API (integrated as <code>tf.keras</code>) provides a high-level interface for building neural networks — useful for nonlinear factor models, return prediction, and sequence models on price data.</p>
<p>Tensors are multi-dimensional arrays (like NumPy) that can run on GPU for accelerated training. For research prototypes, the Keras Sequential API gets a model running in minutes.</p>
<h4>Key Concepts</h4>
<ul>
<li>Tensors: <code>tf.constant</code>, <code>tf.Variable</code> — multi-dimensional arrays on CPU/GPU</li>
<li><code>tf.keras.Sequential</code> — stack layers linearly for feedforward networks</li>
<li>Compile: choose optimizer (<code>Adam</code>), loss (<code>mse</code>), and metrics (<code>mae</code>)</li>
<li><code>model.fit(X, y, epochs, batch_size, validation_split)</code> — training loop</li>
<li>GPU: TensorFlow auto-detects GPUs; install <code>tensorflow[and-cuda]</code> for NVIDIA support</li>
</ul>
<h4>Code Example</h4>
<pre><code>import numpy as np
import tensorflow as tf

np.random.seed(0)
X = np.random.randn(1000, 10).astype(np.float32)
y = (X[:, 0] * 0.5 + X[:, 1] * -0.3 + np.random.randn(1000) * 0.1).astype(np.float32)

model = tf.keras.Sequential([
    tf.keras.layers.Dense(32, activation="relu", input_shape=(10,)),
    tf.keras.layers.Dense(16, activation="relu"),
    tf.keras.layers.Dense(1)
])

model.compile(optimizer="adam", loss="mse", metrics=["mae"])
history = model.fit(X, y, epochs=20, batch_size=32, validation_split=0.2, verbose=0)

loss, mae = model.evaluate(X, y, verbose=0)
print(f"Final MAE: {mae:.4f}")</code></pre>
<div class="resources">
<a href="https://www.tensorflow.org/guide/basics" target="_blank">TensorFlow — Basics</a>
<a href="https://www.tensorflow.org/guide/keras/sequential_model" target="_blank">Keras Sequential Model</a>
<a href="https://realpython.com/tensorflow-python/" target="_blank">Real Python — TensorFlow</a>
</div>`
          },
          {
            name: "PyTorch Basics",
            difficulty: "Medium",
            content: `<h4>Overview</h4>
<p>PyTorch is Facebook's deep learning framework, favored in research for its dynamic computation graph and Pythonic feel. <code>torch.Tensor</code> is the core data structure; <code>autograd</code> automatically computes gradients for backpropagation.</p>
<p>Define models by subclassing <code>nn.Module</code>. Compared to TensorFlow, PyTorch offers more explicit control over the training loop — preferred when experimenting with custom loss functions or research-grade architectures.</p>
<h4>Key Concepts</h4>
<ul>
<li>Tensors: <code>torch.tensor</code>, <code>torch.randn</code> — like NumPy but with GPU support and autograd</li>
<li><code>requires_grad=True</code> tracks operations for automatic differentiation</li>
<li><code>nn.Module</code> — base class; define <code>__init__</code> (layers) and <code>forward</code> (computation)</li>
<li>Training loop: forward → loss → <code>loss.backward()</code> → <code>optimizer.step()</code> → <code>zero_grad()</code></li>
<li>PyTorch is dynamic (eager) by default; TensorFlow 2.x also supports eager mode via Keras</li>
</ul>
<h4>Code Example</h4>
<pre><code>import torch
import torch.nn as nn
import torch.optim as optim

torch.manual_seed(0)
X = torch.randn(1000, 10)
y = X[:, 0] * 0.5 + X[:, 1] * -0.3 + torch.randn(1000) * 0.1
y = y.unsqueeze(1)

class FactorNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(10, 32), nn.ReLU(),
            nn.Linear(32, 16), nn.ReLU(),
            nn.Linear(16, 1)
        )
    def forward(self, x):
        return self.net(x)

model = FactorNet()
optimizer = optim.Adam(model.parameters(), lr=0.001)
loss_fn = nn.MSELoss()

for epoch in range(20):
    pred = model(X)
    loss = loss_fn(pred, y)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()</code></pre>
<div class="resources">
<a href="https://pytorch.org/tutorials/beginner/basics/intro.html" target="_blank">PyTorch — Learn the Basics</a>
<a href="https://pytorch.org/docs/stable/nn.html" target="_blank">PyTorch — nn.Module</a>
<a href="https://realpython.com/pytorch-learn/" target="_blank">Real Python — PyTorch</a>
</div>`
          }
        ]
      }
    ],
    connections: [
      { from: "foundations", to: "numpy" },
      { from: "numpy", to: "pandas" },
      { from: "numpy", to: "vectorization" },
      { from: "pandas", to: "analytics" },
      { from: "vectorization", to: "analytics" }
    ],
    layout: {
      foundations: { x: 10, y: 55 },
      numpy: { x: 30, y: 55 },
      pandas: { x: 50, y: 25 },
      vectorization: { x: 50, y: 80 },
      analytics: { x: 72, y: 55 }
    }
  }
};
