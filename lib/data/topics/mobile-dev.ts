import type { Topic } from '../../types';
import { mobileDevExtraLessons } from './mobile-dev-expanded';

export const mobileDevelopmentTopic: Topic = {
  id: 'mobile-dev',
  title: 'Mobile Development',
  description: 'Build native and cross-platform mobile apps for iOS and Android using Flutter, React Native, Swift, and Kotlin.',
  icon: '📱',
  color: 'bg-blue-500/10',
  textColor: 'text-blue-400',
  borderColor: 'border-blue-500/30',
  difficulty: 'Intermediate',
  tags: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Lifecycle', 'Offline', 'Performance', 'Notifications', 'App Store'],
  lessons: [

    // ── LESSON 1: FLUTTER & DART ─────────────────────────────────────────────
    {
      id: 'mobile-1',
      title: 'Flutter & Dart',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'Flutter is Google\'s open-source UI toolkit for building natively compiled applications for mobile, web, and desktop from a single codebase. It uses Dart — a fast, strongly-typed language optimized for building UIs. The key idea in Flutter is "everything is a widget": your entire UI is a tree of widgets, from the whole screen down to a single icon.',
        },
        {
          type: 'code',
          language: 'dart',
          title: 'Dart Fundamentals — the language behind Flutter',
          content: `// Variables and types
var name = 'Flutter';        // type inferred
String lang = 'Dart';        // explicit type
int version = 3;
double pi = 3.14;
bool isAwesome = true;
List<String> tags = ['mobile', 'web', 'desktop'];
Map<String, int> scores = {'alice': 95, 'bob': 87};

// Null safety (Dart's killer feature)
String? maybeNull = null;    // nullable — must check before use
String notNull = 'hello';    // non-nullable — guaranteed safe

// Functions
int add(int a, int b) => a + b;   // arrow syntax for single expressions

String greet({required String name, String greeting = 'Hello'}) {
  return '\$greeting, \$name!';    // string interpolation with \$
}
print(greet(name: 'Fanny'));       // named parameters

// Classes
class Person {
  final String name;
  int age;

  Person(this.name, this.age);    // shorthand constructor

  Person.fromBirth(this.name, int birthYear)
    : age = DateTime.now().year - birthYear;  // named constructor

  String get info => '\$name (\$age)';     // getter
  bool get isAdult => age >= 18;
}

// Async / Await (used everywhere in Flutter for network calls)
Future<String> fetchUser() async {
  await Future.delayed(Duration(seconds: 1));  // simulates network delay
  return 'User data';
}`,
        },
        {
          type: 'code',
          language: 'dart',
          title: 'Your first Flutter app — StatelessWidget',
          content: `import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

// StatelessWidget — no mutable state, rebuilt only when parent rebuilds
class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'CodeQuest',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.cyan),
        useMaterial3: true,
      ),
      home: const HomePage(),
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Welcome')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.flutter_dash, size: 80, color: Colors.cyan),
            const SizedBox(height: 16),
            Text(
              'Hello Flutter!',
              style: Theme.of(context).textTheme.headlineMedium,
            ),
          ],
        ),
      ),
    );
  }
}`,
        },
        {
          type: 'code',
          language: 'dart',
          title: 'StatefulWidget — adding interactivity',
          content: `// StatefulWidget — has mutable state that can trigger rebuilds
class CounterPage extends StatefulWidget {
  const CounterPage({super.key});

  @override
  State<CounterPage> createState() => _CounterPageState();
}

class _CounterPageState extends State<CounterPage> {
  int _count = 0;   // state variable — underscore means private

  void _increment() {
    setState(() {         // setState() tells Flutter to rebuild this widget
      _count++;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Counter')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text('Count: \$_count', style: const TextStyle(fontSize: 48)),
            const SizedBox(height: 24),
            ElevatedButton(
              onPressed: _increment,
              child: const Text('Tap me'),
            ),
          ],
        ),
      ),
    );
  }
}`,
        },
        {
          type: 'code',
          language: 'dart',
          title: 'Layout Widgets — the building blocks of every screen',
          content: `// Flutter layout is done entirely with widgets (no CSS!)

Column(                          // vertical stack
  crossAxisAlignment: CrossAxisAlignment.start,
  children: [
    Text('Title', style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
    SizedBox(height: 8),         // spacing
    Text('Subtitle', style: TextStyle(color: Colors.grey)),
  ],
)

Row(                             // horizontal stack
  mainAxisAlignment: MainAxisAlignment.spaceBetween,
  children: [
    Icon(Icons.star, color: Colors.amber),
    Text('4.8'),
    Spacer(),                    // fills remaining space
    ElevatedButton(onPressed: () {}, child: Text('Rate')),
  ],
)

// Padding and Container
Padding(
  padding: EdgeInsets.all(16),
  child: Container(
    width: double.infinity,
    decoration: BoxDecoration(
      color: Colors.cyan.shade50,
      borderRadius: BorderRadius.circular(12),
      boxShadow: [BoxShadow(color: Colors.black12, blurRadius: 8)],
    ),
    child: Text('Styled box'),
  ),
)

// ListView.builder — efficient infinite lists
ListView.builder(
  itemCount: items.length,
  itemBuilder: (context, index) {
    return ListTile(
      leading: CircleAvatar(child: Text('\${index + 1}')),
      title: Text(items[index].title),
      subtitle: Text(items[index].subtitle),
      trailing: Icon(Icons.arrow_forward_ios, size: 16),
      onTap: () => Navigator.push(
        context,
        MaterialPageRoute(builder: (_) => DetailPage(item: items[index])),
      ),
    );
  },
)`,
        },
        {
          type: 'tip',
          content: 'Hot reload (press r in the terminal, or Ctrl+S in VS Code with the Flutter extension) updates your running app in milliseconds without losing state. This is Flutter\'s superpower — you can see UI changes instantly as you code.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Flutter Core Concepts',
          items: [
            'Everything is a Widget — UI is built as a tree of immutable widget objects that Flutter renders to a canvas',
            'StatelessWidget: no mutable state, use for static content. StatefulWidget: has a State object, use when data changes.',
            'setState(() { ... }) is the only way to trigger a rebuild — never mutate state directly',
            'Layout: Column (vertical), Row (horizontal), Stack (overlapping), Expanded/Flexible (proportional sizing)',
            'Navigator.push() goes to a new screen; Navigator.pop() goes back. Pass data through constructors.',
          ],
        },
      ],
      exercises: [
        {
          id: 'mobile-1-ex1',
          title: 'Widget Tree Logic',
          description: 'A Flutter Column has 3 children: a Text widget with value 10, a Text with value 20, and a Text with value 30. Write a function that simulates summing the "values" of Text children.',
          type: 'coding',
          starterCode: `function sumWidgetValues(widgets) {
  // widgets is an array of { type: 'Text', value: number }
  // return the sum of all Text widget values
}`,
          solution: `function sumWidgetValues(widgets) {
  return widgets
    .filter(w => w.type === 'Text')
    .reduce((sum, w) => sum + w.value, 0);
}`,
          testCases: [
            { input: [[{ type: 'Text', value: 10 }, { type: 'Text', value: 20 }, { type: 'Text', value: 30 }]], expected: 60 },
            { input: [[{ type: 'Text', value: 5 }, { type: 'Icon', value: 0 }, { type: 'Text', value: 15 }]], expected: 20 },
            { input: [[]], expected: 0 },
          ],
          hints: ['Filter to only Text widgets first', 'Then reduce to sum their values'],
        },
        {
          id: 'mobile-1-ex2',
          title: 'State Counter Logic',
          entryFn: 'counterDemo',
          description: 'Implement the logic of a Flutter counter app: a state object with a count, an increment function, a decrement function (min 0), and a reset function. The counterDemo driver is already complete — the tests exercise your counter through it.',
          type: 'coding',
          starterCode: `function createCounter(initialValue = 0) {
  // Return an object with: count, increment(), decrement() (min 0), reset()
}

// Test driver (already complete — do not modify):
function counterDemo(initialValue) {
  const c = createCounter(initialValue);
  c.increment();
  const afterInc = c.count;
  c.decrement();
  const afterDec = c.count;
  c.reset();
  const afterReset = c.count;
  return { afterInc, afterDec, afterReset };
}`,
          solution: `function createCounter(initialValue = 0) {
  let count = initialValue;
  return {
    get count() { return count; },
    increment() { count++; },
    decrement() { if (count > 0) count--; },
    reset() { count = initialValue; },
  };
}

function counterDemo(initialValue) {
  const c = createCounter(initialValue);
  c.increment();
  const afterInc = c.count;
  c.decrement();
  const afterDec = c.count;
  c.reset();
  const afterReset = c.count;
  return { afterInc, afterDec, afterReset };
}`,
          testCases: [
            { input: [0], expected: { afterInc: 1, afterDec: 0, afterReset: 0 } },
            { input: [5], expected: { afterInc: 6, afterDec: 5, afterReset: 5 } },
          ],
          hints: ['Use a closure to store private count', 'decrement should not go below 0', 'Use a getter (get count() { ... }) so c.count always reads the current value'],
        },
      ],
      quiz: [
        {
          type: 'multiple_choice',
          question: 'What is the difference between StatelessWidget and StatefulWidget in Flutter?',
          options: [
            'StatelessWidget is faster; StatefulWidget is slower',
            'StatelessWidget has no mutable state and only rebuilds when its parent rebuilds. StatefulWidget has a separate State object whose setState() method triggers rebuilds independently.',
            'StatelessWidget cannot have child widgets; StatefulWidget can',
            'StatefulWidget requires a database connection; StatelessWidget does not',
          ],
          correct: 1,
          explanation: 'StatelessWidget is immutable — its build() method is called whenever the parent rebuilds. StatefulWidget creates a separate State object that persists across rebuilds. Calling setState() inside the State object tells Flutter to call build() again with the new state, updating only that widget subtree.',
        },
        {
          type: 'fill_blank',
          question: 'In Flutter, to update a state variable and trigger a UI rebuild, you wrap the mutation inside [BLANK]. The widget responsible for managing mutable data is called a [BLANK].',
          blanks: ['setState(() { })', 'StatefulWidget'],
          explanation: 'setState() schedules a rebuild of the State\'s widget. Without it, you can change a variable but Flutter will not know to redraw the screen. Only StatefulWidget has a State object with setState() — StatelessWidget has no mutable state.',
        },
      ],
    },

    // ── LESSON 2: REACT NATIVE ────────────────────────────────────────────────
    {
      id: 'mobile-2',
      title: 'React Native',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'React Native lets you build real native mobile apps using JavaScript and React. Unlike a web view wrapper, React Native renders actual native components — a <View> becomes a UIView on iOS and android.view on Android. If you already know React, the mental model transfers directly: components, props, state, hooks, and JSX all work the same way.',
        },
        {
          type: 'code',
          language: 'jsx',
          title: 'Core Components — the mobile equivalents of HTML',
          content: `import React, { useState } from 'react';
import {
  View,         // like <div>         — layout container
  Text,         // like <p>/<span>    — renders text
  TextInput,    // like <input>       — text field
  TouchableOpacity, // like <button>  — pressable with opacity feedback
  Image,        // like <img>
  ScrollView,   // scrollable container
  FlatList,     // virtualized list (efficient for 1000+ items)
  StyleSheet,
} from 'react-native';

export default function App() {
  const [name, setName] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>React Native</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}   // fires on every keystroke
      />
      <TouchableOpacity
        style={styles.button}
        onPress={() => alert(\`Hello, \${name}!\`)}
      >
        <Text style={styles.buttonText}>Say Hello</Text>
      </TouchableOpacity>
    </View>
  );
}

// All styling is done with StyleSheet.create — similar to CSS but in JS
// No cascading, no selectors — each component has its own style
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#fff' },
  title:     { fontSize: 28, fontWeight: 'bold', marginBottom: 16, color: '#1a1a2e' },
  input:     { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, fontSize: 16 },
  button:    { backgroundColor: '#06b6d4', padding: 14, borderRadius: 8, marginTop: 12, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});`,
        },
        {
          type: 'code',
          language: 'jsx',
          title: 'FlatList — efficient rendering of long lists',
          content: `import { FlatList, View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const TASKS = [
  { id: '1', title: 'Learn React Native', done: true },
  { id: '2', title: 'Build a Todo App', done: false },
  { id: '3', title: 'Deploy to App Store', done: false },
];

function TaskItem({ item, onToggle }) {
  return (
    <TouchableOpacity style={styles.item} onPress={() => onToggle(item.id)}>
      <View style={[styles.checkbox, item.done && styles.checked]} />
      <Text style={[styles.taskText, item.done && styles.strikethrough]}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );
}

export default function TaskList() {
  const [tasks, setTasks] = useState(TASKS);

  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, done: !t.done } : t)
    );
  };

  return (
    <FlatList
      data={tasks}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <TaskItem item={item} onToggle={toggleTask} />
      )}
      // FlatList only renders visible items — critical for performance
      // ListView (deprecated) rendered everything at once
    />
  );
}`,
        },
        {
          type: 'code',
          language: 'jsx',
          title: 'Navigation with React Navigation',
          content: `// Install: npx expo install @react-navigation/native @react-navigation/stack

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

// Root navigator — wraps your entire app
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Detail" component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Navigate to a screen and pass data
function HomeScreen({ navigation }) {
  return (
    <View>
      <Text>Home</Text>
      <TouchableOpacity onPress={() =>
        navigation.navigate('Detail', { taskId: '42', title: 'My Task' })
      }>
        <Text>View Detail</Text>
      </TouchableOpacity>
    </View>
  );
}

// Receive data from the previous screen
function DetailScreen({ route, navigation }) {
  const { taskId, title } = route.params;   // access passed data
  return (
    <View>
      <Text>Task #{taskId}: {title}</Text>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text>← Go Back</Text>
      </TouchableOpacity>
    </View>
  );
}`,
        },
        {
          type: 'tip',
          content: 'Use Expo to get started with React Native. Running "npx create-expo-app MyApp" gets you a working app in 2 minutes — no Xcode or Android Studio required. Scan the QR code with the Expo Go app on your phone to see changes live.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'React Native Key Concepts',
          items: [
            'Core components: View (layout), Text (all text must be in <Text>), TextInput, TouchableOpacity, FlatList, Image',
            'All styling via StyleSheet.create() — uses a subset of CSS with camelCase properties (marginTop not margin-top)',
            'No cascading styles — every component styles itself independently',
            'FlatList is virtualized: only renders visible items. Always use it over ScrollView for large lists.',
            'React Navigation is the standard: Stack for push/pop, Tab for bottom tabs, Drawer for side menus',
          ],
        },
      ],
      exercises: [
        {
          id: 'mobile-2-ex1',
          title: 'StyleSheet Merge Logic',
          description: 'In React Native, you can pass an array of styles to merge them (later styles override earlier ones). Implement a mergeStyles function that merges an array of style objects, with later objects taking priority.',
          type: 'coding',
          starterCode: `function mergeStyles(stylesArray) {
  // Merge array of style objects, later values override earlier ones
  // Same behavior as React Native's array style prop
}`,
          solution: `function mergeStyles(stylesArray) {
  return stylesArray.reduce((acc, style) => ({ ...acc, ...style }), {});
}`,
          testCases: [
            { input: [[{ color: 'red', fontSize: 16 }, { color: 'blue' }]], expected: { color: 'blue', fontSize: 16 } },
            { input: [[{ padding: 8 }, { padding: 16, margin: 4 }]], expected: { padding: 16, margin: 4 } },
            { input: [[{ fontWeight: 'bold' }]], expected: { fontWeight: 'bold' } },
          ],
          hints: ['Use Object.assign or spread operator', 'Later items in the array should win'],
        },
        {
          id: 'mobile-2-ex2',
          title: 'FlatList Key Extraction',
          description: 'React Native\'s FlatList requires a keyExtractor function that returns a unique string key for each item. Implement keyExtractor that returns item.id as a string, or falls back to the index as a string.',
          type: 'coding',
          starterCode: `function keyExtractor(item, index) {
  // Return item.id as string if it exists, otherwise return index as string
}`,
          solution: `function keyExtractor(item, index) {
  return item.id != null ? String(item.id) : String(index);
}`,
          testCases: [
            { input: [{ id: 42, name: 'Alice' }, 0], expected: '42' },
            { input: [{ name: 'Bob' }, 3], expected: '3' },
            { input: [{ id: 'abc', name: 'Carol' }, 1], expected: 'abc' },
          ],
          hints: ['Use String() to convert to string', 'Check if item.id exists with != null (catches both null and undefined)'],
        },
      ],
      quiz: [
        {
          type: 'multiple_choice',
          question: 'Why does React Native use FlatList instead of mapping items into a ScrollView for large lists?',
          options: [
            'FlatList supports horizontal scrolling; ScrollView does not',
            'FlatList is virtualized — it only renders items currently visible on screen, recycling components as you scroll. ScrollView renders all items at once, which crashes or lags with hundreds of items.',
            'FlatList automatically sorts items; ScrollView does not',
            'ScrollView requires a database; FlatList does not',
          ],
          correct: 1,
          explanation: 'FlatList uses windowing/virtualization: at any time, only the items visible on screen (plus a small buffer) are actually rendered as native views. When you scroll, off-screen components are unmounted and their slots reused. ScrollView renders every single item upfront — fine for 20 items, but 1000 items would render 1000 native views simultaneously, destroying performance and memory.',
        },
        {
          type: 'debug',
          question: 'This React Native component will crash on iOS and Android. What is wrong?',
          code: `export default function Greeting({ name }) {
  return (
    <View>
      Hello, {name}!
    </View>
  );
}`,
          options: [
            'View cannot have children',
            'Text content cannot be placed directly inside a View — it must be wrapped in a <Text> component. Raw strings outside <Text> throw an error on native.',
            'name prop is not passed correctly',
            'The component must be a class component to render text',
          ],
          correct: 1,
          explanation: 'Unlike the web where divs can contain raw text, React Native\'s native bridge requires ALL text to be inside a <Text> component. The fix: <View><Text>Hello, {name}!</Text></View>. This is one of the most common mistakes when coming from React web.',
        },
      ],
    },

    // ── LESSON 3: ANDROID DEVELOPMENT ────────────────────────────────────────
    {
      id: 'mobile-3',
      title: 'Android Development with Kotlin',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'Android is the world\'s most-used mobile OS with 3+ billion active devices. Modern Android development uses Kotlin — a concise, null-safe language that runs on the JVM — and Jetpack Compose, Google\'s modern declarative UI toolkit. Compose replaced the old XML layout system and works similarly to Flutter and React: you describe what the UI should look like, and the framework handles rendering.',
        },
        {
          type: 'code',
          language: 'kotlin',
          title: 'Kotlin Essentials — what makes it better than Java',
          content: `// Type inference
val name = "Android"           // immutable (val = value)
var count = 0                  // mutable (var = variable)

// Null safety — NullPointerException is almost impossible in Kotlin
var s: String = "hello"        // non-nullable, cannot be null
var n: String? = null          // nullable, must check before using
println(n?.length)             // safe call — returns null instead of crashing
println(n ?: "default")        // elvis operator — use default if null

// Data classes — value objects with equals/hashCode/copy for free
data class User(val id: Int, val name: String, val email: String)
val alice = User(1, "Alice", "alice@example.com")
val bob = alice.copy(name = "Bob", id = 2)  // copy with changed fields

// Extension functions — add methods to existing classes
fun String.toTitleCase(): String =
  split(" ").joinToString(" ") { it.replaceFirstChar(Char::uppercase) }

println("hello world".toTitleCase())  // "Hello World"

// Coroutines — Kotlin's answer to async/await
import kotlinx.coroutines.*

suspend fun fetchUser(): User {
  delay(1000)   // non-blocking delay
  return User(1, "Alice", "alice@example.com")
}

// Launch a coroutine (like async/await in JS)
GlobalScope.launch {
  val user = fetchUser()  // suspend, but doesn't block the thread
  println(user.name)
}`,
        },
        {
          type: 'code',
          language: 'kotlin',
          title: 'Jetpack Compose — declarative UI for Android',
          content: `import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.foundation.layout.*

// @Composable marks a function that describes UI
// Compose functions are called "composables" — similar to Flutter widgets
@Composable
fun CounterScreen() {
  var count by remember { mutableStateOf(0) }  // state in Compose

  // remember: keeps state across recompositions
  // mutableStateOf: observable — changes trigger recomposition

  Column(
    modifier = Modifier
      .fillMaxSize()
      .padding(24.dp),
    horizontalAlignment = Alignment.CenterHorizontally,
    verticalArrangement = Arrangement.Center,
  ) {
    Text(
      text = "Count: \$count",
      style = MaterialTheme.typography.displayMedium,
    )
    Spacer(modifier = Modifier.height(24.dp))
    Button(onClick = { count++ }) {
      Text("Increment")
    }
    OutlinedButton(
      onClick = { count-- },
      modifier = Modifier.padding(top = 8.dp)
    ) {
      Text("Decrement")
    }
  }
}

// LazyColumn is Compose's equivalent of FlatList / RecyclerView
@Composable
fun TaskList(tasks: List<Task>) {
  LazyColumn {
    items(tasks) { task ->
      TaskRow(task)         // called once per visible item
    }
  }
}`,
        },
        {
          type: 'code',
          language: 'kotlin',
          title: 'ViewModel + StateFlow — proper state management',
          content: `import androidx.lifecycle.ViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow

// ViewModel survives screen rotation — holds business logic and state
// Never put UI logic in ViewModel, never put data logic in Composable
class TaskViewModel : ViewModel() {
  private val _tasks = MutableStateFlow<List<Task>>(emptyList())
  val tasks = _tasks.asStateFlow()   // expose as read-only

  private val _isLoading = MutableStateFlow(false)
  val isLoading = _isLoading.asStateFlow()

  fun addTask(title: String) {
    val newTask = Task(id = UUID.randomUUID().toString(), title = title)
    _tasks.value = _tasks.value + newTask
  }

  fun toggleTask(id: String) {
    _tasks.value = _tasks.value.map { task ->
      if (task.id == id) task.copy(done = !task.done) else task
    }
  }

  fun deleteTask(id: String) {
    _tasks.value = _tasks.value.filter { it.id != id }
  }
}

// In your Composable — collect the flow as state
@Composable
fun TaskScreen(viewModel: TaskViewModel = viewModel()) {
  val tasks by viewModel.tasks.collectAsState()
  val isLoading by viewModel.isLoading.collectAsState()

  // UI recomposes automatically when tasks or isLoading changes
}`,
        },
        {
          type: 'warning',
          content: 'Never update UI directly from a background thread in Android. Always use coroutines with the correct dispatcher: Dispatchers.IO for network/database work, Dispatchers.Main for UI updates. ViewModel\'s viewModelScope handles this automatically.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Android / Kotlin Key Concepts',
          items: [
            'val = immutable, var = mutable. Prefer val. Kotlin enforces null safety at compile time — no NullPointerExceptions.',
            'Jetpack Compose uses @Composable functions. State is held with remember { mutableStateOf() }. Changes trigger recomposition.',
            'ViewModel: survives screen rotation, holds state and business logic. Never reference the Activity/Context inside ViewModel.',
            'Coroutines: use suspend fun for async work. viewModelScope.launch{ } for ViewModel, lifecycleScope.launch{ } for Activities.',
            'Modifier chains customize composables: Modifier.fillMaxSize().padding(16.dp).background(Color.White)',
          ],
        },
      ],
      exercises: [
        {
          id: 'mobile-3-ex1',
          title: 'Null-Safe Operations',
          entryFn: 'nullSafeDemo',
          description: 'Implement Kotlin-style null safety in JavaScript. Given a value that may be null/undefined, implement safeGet (returns value or default) and safeCall (applies function only if value exists, returns null otherwise). The nullSafeDemo driver is already complete — the tests exercise both functions through it.',
          type: 'coding',
          starterCode: `function safeGet(value, defaultValue) {
  // Return value if not null/undefined, otherwise return defaultValue
  // Equivalent to Kotlin's ?: (elvis operator)
}

function safeCall(value, fn) {
  // Apply fn(value) only if value is not null/undefined, else return null
  // Equivalent to Kotlin's ?. (safe call operator)
}

// Test driver (already complete — do not modify):
function nullSafeDemo(value, defaultValue) {
  return {
    got: safeGet(value, defaultValue),
    len: safeCall(value, v => v.length),
  };
}`,
          solution: `function safeGet(value, defaultValue) {
  return value != null ? value : defaultValue;
}

function safeCall(value, fn) {
  return value != null ? fn(value) : null;
}

function nullSafeDemo(value, defaultValue) {
  return {
    got: safeGet(value, defaultValue),
    len: safeCall(value, v => v.length),
  };
}`,
          testCases: [
            { input: [null, 'default'], expected: { got: 'default', len: null }, label: 'null falls back' },
            { input: ['hello', 'default'], expected: { got: 'hello', len: 5 }, label: 'Present value passes through' },
            { input: [undefined, 'x'], expected: { got: 'x', len: null }, label: 'undefined also falls back' },
          ],
          hints: ['Use != null to catch both null and undefined (like Kotlin)', 'safeCall should return null if value is null, otherwise apply the function'],
        },
        {
          id: 'mobile-3-ex2',
          title: 'Immutable State Update',
          description: 'In Compose/Android, state is updated immutably. Implement toggleTask: given an array of task objects and a task id, return a NEW array where the matching task has its done property flipped — without mutating the original.',
          type: 'coding',
          starterCode: `function toggleTask(tasks, id) {
  // Return a new array — do not mutate the original
  // Flip the done property of the task with matching id
}`,
          solution: `function toggleTask(tasks, id) {
  return tasks.map(task =>
    task.id === id ? { ...task, done: !task.done } : task
  );
}`,
          testCases: [
            { input: [[{ id: '1', title: 'Buy milk', done: false }, { id: '2', title: 'Walk dog', done: true }], '1'], expected: [{ id: '1', title: 'Buy milk', done: true }, { id: '2', title: 'Walk dog', done: true }] },
            { input: [[{ id: '1', title: 'Buy milk', done: true }], '1'], expected: [{ id: '1', title: 'Buy milk', done: false }] },
          ],
          hints: ['Use .map() to return a new array', 'Use spread { ...task, done: !task.done } for the matching item'],
        },
      ],
      quiz: [
        {
          type: 'multiple_choice',
          question: 'Why does Android development use ViewModel to hold state instead of storing it directly in the Activity or Composable?',
          options: [
            'ViewModel is faster than Activity',
            'ViewModel survives configuration changes like screen rotation. When the screen rotates, the Activity is destroyed and recreated — but the ViewModel is kept alive, preserving state and ongoing network calls.',
            'ViewModel allows access to the network; Activity does not',
            'ViewModel is required by the Android Store for publishing apps',
          ],
          correct: 1,
          explanation: 'Screen rotation is a "configuration change" that destroys and recreates the Activity. Without ViewModel, all your state (loaded data, form fields, etc.) would be lost on rotation. ViewModel lives outside the Activity lifecycle — it is only destroyed when the user actually leaves the screen, not on rotation. This makes it the right place for state and business logic.',
        },
        {
          type: 'code_predict',
          question: 'What does this Kotlin code print? (val and null safety)',
          code: `val name: String? = null
val length = name?.length ?: -1
println(length)`,
          expected: '-1',
          explanation: 'name is null. The safe call name?.length returns null (instead of throwing NullPointerException). The elvis operator ?: then provides -1 as the fallback value when the left side is null. So println prints -1.',
        },
      ],
    },

    // ── LESSON 4: IOS DEVELOPMENT ─────────────────────────────────────────────
    {
      id: 'mobile-4',
      title: 'iOS Development with Swift & SwiftUI',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'iOS development uses Swift — Apple\'s fast, safe, and expressive language — paired with SwiftUI, Apple\'s modern declarative UI framework. SwiftUI replaced UIKit (the older imperative framework) and follows the same reactive pattern as Flutter and Compose: you describe the UI as a function of state, and SwiftUI re-renders when state changes. You need a Mac with Xcode to build and test iOS apps.',
        },
        {
          type: 'code',
          language: 'swift',
          title: 'Swift Fundamentals',
          content: `// Constants and variables
let name = "iOS"       // let = constant (immutable)
var count = 0          // var = variable (mutable)

// Optionals — Swift's null safety system
var email: String? = nil    // Optional — may be nil
var city: String = "NYC"    // Non-optional — guaranteed non-nil

// Unwrap safely with if let
if let email = email {
    print("Email: \\(email)")   // string interpolation with \\()
} else {
    print("No email")
}

// Nil coalescing — like Kotlin's ?: operator
let display = email ?? "No email provided"

// Structs and Classes
// Structs are value types (copied on assignment) — preferred for data models
struct Task {
    let id: UUID
    var title: String
    var isDone: Bool

    mutating func toggle() { isDone.toggle() }
}

// Enums with associated values — extremely powerful in Swift
enum NetworkResult {
    case success(data: Data)
    case failure(error: Error)
    case loading
}

func handleResult(_ result: NetworkResult) {
    switch result {
    case .success(let data):
        print("Got \\(data.count) bytes")
    case .failure(let error):
        print("Error: \\(error.localizedDescription)")
    case .loading:
        print("Loading...")
    }
}

// Closures (like arrow functions in JS)
let numbers = [3, 1, 4, 1, 5, 9]
let sorted = numbers.sorted { $0 < $1 }
let doubled = numbers.map { $0 * 2 }
let evens = numbers.filter { $0 % 2 == 0 }`,
        },
        {
          type: 'code',
          language: 'swift',
          title: 'SwiftUI — declarative UI with @State and @Binding',
          content: `import SwiftUI

// Every SwiftUI view is a struct conforming to the View protocol
// The body property returns what to display
struct CounterView: View {
    @State private var count = 0   // @State: local mutable state
                                    // changes trigger a view re-render

    var body: some View {
        VStack(spacing: 24) {
            Text("Count: \\(count)")
                .font(.largeTitle)
                .fontWeight(.bold)

            HStack(spacing: 16) {
                Button("−") { count -= 1 }
                    .buttonStyle(.bordered)
                Button("+") { count += 1 }
                    .buttonStyle(.borderedProminent)
            }

            if count > 10 {
                Text("That's a lot!")
                    .foregroundColor(.orange)
                    .transition(.opacity)
            }
        }
        .padding()
        .animation(.default, value: count)
    }
}

// @Binding — pass state DOWN to child views so they can mutate it
struct ToggleRow: View {
    let title: String
    @Binding var isOn: Bool    // reference to parent's @State

    var body: some View {
        HStack {
            Text(title)
            Spacer()
            Toggle("", isOn: \$isOn)    // \$ passes the binding
        }
        .padding()
    }
}`,
        },
        {
          type: 'code',
          language: 'swift',
          title: 'List, NavigationStack, and @ObservableObject',
          content: `import SwiftUI
import Combine

// @ObservableObject — shared state across multiple views
// @Published properties trigger view updates when changed
class TaskStore: ObservableObject {
    @Published var tasks: [Task] = []

    func addTask(title: String) {
        tasks.append(Task(id: UUID(), title: title, isDone: false))
    }

    func toggle(_ task: Task) {
        if let index = tasks.firstIndex(where: { \$0.id == task.id }) {
            tasks[index].isDone.toggle()
        }
    }

    func delete(at offsets: IndexSet) {
        tasks.remove(atOffsets: offsets)
    }
}

struct TaskListView: View {
    @StateObject var store = TaskStore()  // creates and owns the object
    @State private var newTitle = ""

    var body: some View {
        NavigationStack {
            List {
                // Add task row
                HStack {
                    TextField("New task...", text: \$newTitle)
                    Button("Add") {
                        guard !newTitle.isEmpty else { return }
                        store.addTask(title: newTitle)
                        newTitle = ""
                    }
                }

                // Task rows
                ForEach(store.tasks) { task in
                    HStack {
                        Image(systemName: task.isDone ? "checkmark.circle.fill" : "circle")
                            .foregroundColor(task.isDone ? .green : .gray)
                        Text(task.title)
                            .strikethrough(task.isDone)
                        Spacer()
                    }
                    .onTapGesture { store.toggle(task) }
                }
                .onDelete(perform: store.delete)   // swipe to delete
            }
            .navigationTitle("Tasks")
            .toolbar {
                EditButton()                       // built-in edit mode
            }
        }
    }
}`,
        },
        {
          type: 'code',
          language: 'swift',
          title: 'Async/Await and network calls in SwiftUI',
          content: `import SwiftUI

struct WeatherView: View {
    @State private var temperature: String = "--"
    @State private var isLoading = false
    @State private var error: String? = nil

    var body: some View {
        VStack(spacing: 16) {
            if isLoading {
                ProgressView("Fetching weather...")
            } else if let error = error {
                Text("Error: \\(error)").foregroundColor(.red)
            } else {
                Text("\\(temperature)°C")
                    .font(.system(size: 72, weight: .thin))
            }

            Button("Refresh") {
                Task { await loadWeather() }   // launch async task
            }
        }
        .task {                   // runs when view appears, cancels when view leaves
            await loadWeather()
        }
    }

    func loadWeather() async {
        isLoading = true
        defer { isLoading = false }   // always runs, even if error thrown

        do {
            let url = URL(string: "https://api.open-meteo.com/v1/forecast?latitude=40.71&longitude=-74.01&current=temperature_2m")!
            let (data, _) = try await URLSession.shared.data(from: url)
            let json = try JSONDecoder().decode(WeatherResponse.self, from: data)
            temperature = String(format: "%.1f", json.current.temperature_2m)
        } catch {
            self.error = error.localizedDescription
        }
    }
}`,
        },
        {
          type: 'tip',
          content: 'Xcode Previews are SwiftUI\'s superpower. Add a #Preview block below any View struct and Xcode renders it live in the canvas as you type — no need to run the simulator. Use multiple previews to test different states (loading, error, empty, dark mode).',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'SwiftUI / iOS Key Concepts',
          items: [
            'let = constant, var = variable. Optionals (String?) may be nil — unwrap with if let or use ?? for a default.',
            '@State: local view state. @Binding: reference to parent\'s state. @StateObject: creates and owns a reference type. @ObservedObject: references an existing object.',
            'Views are structs, not classes. body is computed every time state changes — keep it fast and pure.',
            '.task { } modifier runs async work when a view appears and automatically cancels on disappear.',
            'List with ForEach + .onDelete = swipe-to-delete for free. NavigationStack with .navigationTitle for screen titles.',
          ],
        },
      ],
      exercises: [
        {
          id: 'mobile-4-ex1',
          title: 'Optional Chaining',
          description: 'Implement optional chaining and nil coalescing in JavaScript to match Swift\'s behavior. Given a nested object that may have null values, safely access nested properties with a fallback.',
          type: 'coding',
          starterCode: `function safeAccess(obj, path, fallback) {
  // path is an array of keys, e.g. ['user', 'address', 'city']
  // Navigate the path safely — return fallback if any key is null/undefined
  // Equivalent to Swift's obj?.user?.address?.city ?? fallback
}`,
          solution: `function safeAccess(obj, path, fallback) {
  let current = obj;
  for (const key of path) {
    if (current == null) return fallback;
    current = current[key];
  }
  return current != null ? current : fallback;
}`,
          testCases: [
            { input: [{ user: { address: { city: 'NYC' } } }, ['user', 'address', 'city'], 'Unknown'], expected: 'NYC' },
            { input: [{ user: null }, ['user', 'address', 'city'], 'Unknown'], expected: 'Unknown' },
            { input: [{}, ['user', 'name'], 'Anonymous'], expected: 'Anonymous' },
          ],
          hints: ['Loop through each key in the path', 'Return fallback as soon as any level is null/undefined'],
        },
        {
          id: 'mobile-4-ex2',
          title: 'Immutable Task Toggle (Swift-style)',
          description: 'In SwiftUI, state updates must return new values (structs are value types). Implement a function that toggles a task\'s isDone property and returns the updated array without mutating the original.',
          type: 'coding',
          starterCode: `function toggleTaskById(tasks, id) {
  // Return a new array with the matching task's isDone flipped
  // Do not mutate original array (value-type semantics like Swift structs)
}`,
          solution: `function toggleTaskById(tasks, id) {
  return tasks.map(task =>
    task.id === id ? { ...task, isDone: !task.isDone } : task
  );
}`,
          testCases: [
            { input: [[{ id: 1, title: 'Buy groceries', isDone: false }], 1], expected: [{ id: 1, title: 'Buy groceries', isDone: true }] },
            { input: [[{ id: 1, title: 'Call mom', isDone: true }, { id: 2, title: 'Read book', isDone: false }], 2], expected: [{ id: 1, title: 'Call mom', isDone: true }, { id: 2, title: 'Read book', isDone: true }] },
          ],
          hints: ['Use .map() for a new array', 'Spread the task object { ...task } and override isDone'],
        },
      ],
      quiz: [
        {
          type: 'multiple_choice',
          question: 'In SwiftUI, what is the difference between @State and @Binding?',
          options: [
            '@State is for strings; @Binding is for booleans',
            '@State is the source of truth — it owns and stores the value. @Binding is a reference to another view\'s @State — it lets child views read and modify parent state without owning a copy.',
            '@State works for classes; @Binding works for structs',
            '@Binding persists data to disk; @State is only in memory',
          ],
          correct: 1,
          explanation: '@State creates the actual storage for a value inside a view. @Binding creates a two-way reference to that storage in another view. The pattern is: parent has @State, child receives @Binding (passed with the $ prefix). When the child modifies the binding, the parent\'s state updates and both views re-render.',
        },
        {
          type: 'fill_blank',
          question: 'In Swift, a variable that can hold nil is called an [BLANK]. You access its value safely using [BLANK] syntax, which returns nil instead of crashing if the value is absent.',
          blanks: ['Optional', 'optional chaining (?.)'],
          explanation: 'Swift Optionals (declared with ?) represent values that may or may not be present. Optional chaining (using ?.) lets you call methods and access properties on optionals — if any link in the chain is nil, the entire expression short-circuits to nil instead of crashing, similar to JavaScript\'s ?. operator.',
        },
      ],
    },
    ...mobileDevExtraLessons,
  ],
};
