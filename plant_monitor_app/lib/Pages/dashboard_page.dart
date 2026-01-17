import 'package:flutter/material.dart';
import 'package:fl_chart/fl_chart.dart';

class SunlightMonitorPage extends StatefulWidget {
  const SunlightMonitorPage({super.key});

  @override
  State<SunlightMonitorPage> createState() => _SunlightMonitorPageState();
}

class _SunlightMonitorPageState extends State<SunlightMonitorPage> {
  final List<String> _plants = [
    'Aloe Vera',
    'Snake Plant',
    'Peace Lily',
    'Rose',
    'Cactus',
    'Money Plant',
  ];

  String? _selectedPlant;
  final TextEditingController _hoursController = TextEditingController();
  double _sunlightHours = 0;
  String _status = '';
  double _percentage = 0;

  void _analyzeSunlight() {
    setState(() {
      _sunlightHours = double.tryParse(_hoursController.text) ?? 0;

      if (_sunlightHours < 3) {
        _status = 'Low Sunlight';
        _percentage = (_sunlightHours / 6) * 100;
      } else if (_sunlightHours >= 3 && _sunlightHours <= 6) {
        _status = 'Ideal Sunlight';
        _percentage = (_sunlightHours / 6) * 100;
      } else {
        _status = 'High Sunlight';
        _percentage = 100;
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Sunlight Monitor'),
        backgroundColor: const Color(0xFF98FF98),
      ),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Search Bar
            Autocomplete<String>(
              optionsBuilder: (TextEditingValue textEditingValue) {
                return _plants.where((String plant) {
                  return plant.toLowerCase().contains(
                    textEditingValue.text.toLowerCase(),
                  );
                });
              },
              onSelected: (String selection) {
                setState(() {
                  _selectedPlant = selection;
                });
              },
              fieldViewBuilder:
                  (context, controller, focusNode, onFieldSubmitted) {
                return TextField(
                  controller: controller,
                  focusNode: focusNode,
                  decoration: InputDecoration(
                    labelText: 'Search Plant',
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                    ),
                    prefixIcon: const Icon(Icons.search),
                  ),
                );
              },
            ),
            const SizedBox(height: 20),

            if (_selectedPlant != null)
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Selected Plant: $_selectedPlant',
                    style: const TextStyle(
                        fontWeight: FontWeight.bold, fontSize: 16),
                  ),
                  const SizedBox(height: 16),

                  // Input sunlight hours
                  TextField(
                    controller: _hoursController,
                    keyboardType:
                    const TextInputType.numberWithOptions(decimal: true),
                    decoration: InputDecoration(
                      labelText: 'Enter sunlight hours (0 - 10)',
                      border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(12),
                      ),
                      suffixIcon: IconButton(
                        icon: const Icon(Icons.check_circle, color: Colors.green),
                        onPressed: _analyzeSunlight,
                      ),
                    ),
                  ),
                  const SizedBox(height: 20),

                  // Status
                  if (_status.isNotEmpty)
                    Column(
                      children: [
                        Text(
                          _status,
                          style: TextStyle(
                            fontSize: 18,
                            fontWeight: FontWeight.bold,
                            color: _status == 'Low Sunlight'
                                ? Colors.orange
                                : _status == 'Ideal Sunlight'
                                ? Colors.green
                                : Colors.red,
                          ),
                        ),
                        const SizedBox(height: 20),

                        // Donut Chart
                        SizedBox(
                          height: 200,
                          width: 200,
                          child: PieChart(
                            PieChartData(
                              centerSpaceRadius: 60,
                              sections: [
                                PieChartSectionData(
                                  color: Colors.yellow.shade700,
                                  value: _percentage,
                                  title:
                                  '${_percentage.toStringAsFixed(1)}%',
                                  radius: 60,
                                  titleStyle: const TextStyle(
                                      color: Colors.white,
                                      fontWeight: FontWeight.bold),
                                ),
                                PieChartSectionData(
                                  color: Colors.grey.shade300,
                                  value: 100 - _percentage,
                                  title: '',
                                  radius: 60,
                                ),
                              ],
                            ),
                          ),
                        ),
                      ],
                    ),
                ],
              ),
          ],
        ),
      ),
    );
  }
}

