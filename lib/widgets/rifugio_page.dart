import 'package:flutter/material.dart';

class RifugioPage extends StatelessWidget {
  const RifugioPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(16),
      child: ListView(
        children: const [
          Column(
            children: [
              Row(
                mainAxisSize: MainAxisSize.max,
                children: [
                  Expanded(
                    flex: 2,
                    child: Card(
                      child: Text("Camera matrimoniale"),
                    ),
                  ),
                  Expanded(
                    flex: 1,
                    child: Card(
                      child: Text("Camera matrimoniale (economy)"),
                    ),
                  ),
                ],
              ),
              Row(
                children: [],
              ),
            ],
          )
        ],
      ),
    );
  }
}
